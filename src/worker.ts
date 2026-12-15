import { Hono } from "hono";

type ContributionLevel =
  | "NONE"
  | "FIRST_QUARTILE"
  | "SECOND_QUARTILE"
  | "THIRD_QUARTILE"
  | "FOURTH_QUARTILE";

interface Env {
  STATIC_ASSETS: Fetcher;
  MICROBLOG_DB: D1Database;
  MULTIBLOG_DB: D1Database;
  GITHUB_TOKEN?: string;
  GITHUB_USERNAME?: string;
}

interface GitHubGraphQLResponse {
  data?: {
    user?: {
      contributionsCollection?: {
        contributionCalendar?: {
          totalContributions: number;
          weeks: Array<{
            contributionDays: Array<{
              date: string;
              contributionCount: number;
              contributionLevel: ContributionLevel;
            }>;
          }>;
        };
        commitContributionsByRepository?: Array<{
          repository: {
            nameWithOwner: string;
            isPrivate: boolean;
          };
          contributions: {
            nodes: Array<{
              occurredAt: string;
              commitCount: number;
            }>;
          };
        }>;
      };
    } | null;
  };
  errors?: Array<{ message: string }>;
}

interface MicroblogPostRow {
  slug: string;
  title: string;
  cover_image_url: string | null;
  image_url: string | null;
  published_at: string | null;
  created_at: string;
}

interface MultiblogArticleRow {
  domain: string;
  name: string;
  hero_image: string | null;
  slug: string;
  title: string;
  markdown_content: string;
  published_at: number;
}

interface NormalizedBlogPost {
  id: string;
  title: string;
  url: string;
  thumbnailUrl: string;
  blogName: string;
  blogDomain: string;
  publishedAt: string;
  timestampMs: number;
}

const LEGACY_POST_HOSTS = new Set([
  "canadavisa.pro",
  "moneyblog.site",
  "k6.wiki",
  "bankingblog.net",
]);

const GITHUB_CONTRIBUTIONS_QUERY = `
query($login: String!, $from: DateTime!, $to: DateTime!) {
  user(login: $login) {
    contributionsCollection(from: $from, to: $to) {
      contributionCalendar {
        totalContributions
        weeks {
          contributionDays {
            date
            contributionCount
            contributionLevel
          }
        }
      }
      commitContributionsByRepository(maxRepositories: 100) {
        repository {
          nameWithOwner
          isPrivate
        }
        contributions(first: 100) {
          nodes {
            occurredAt
            commitCount
          }
        }
      }
    }
  }
}
`;

function sanitizeHttpsUrl(rawUrl: string | null | undefined, baseOrigin?: string): string {
  if (!rawUrl || typeof rawUrl !== "string") return "";
  const trimmed = rawUrl.trim();
  if (!trimmed) return "";

  try {
    const resolved =
      trimmed.startsWith("/") && baseOrigin
        ? new URL(trimmed, baseOrigin)
        : new URL(trimmed);
    if (resolved.protocol !== "https:") return "";
    return resolved.toString();
  } catch {
    return "";
  }
}

function parseSqlTimestampMs(value: string | null | undefined): number {
  if (!value) return 0;
  const trimmed = value.trim();
  if (!trimmed) return 0;
  const normalized =
    /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/.test(trimmed)
      ? `${trimmed.replace(" ", "T")}Z`
      : trimmed;
  const parsed = Date.parse(normalized);
  return Number.isFinite(parsed) ? parsed : 0;
}

function parseFrontmatter(markdown: string): Record<string, string> {
  const result: Record<string, string> = {};
  if (!markdown || !markdown.startsWith("---")) return result;
  const match = markdown.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
  if (!match) return result;

  const block = match[1];
  for (const line of block.split(/\r?\n/)) {
    const kv = line.match(/^([A-Za-z0-9_-]+)\s*:\s*(.*)$/);
    if (!kv) continue;
    const key = kv[1].trim();
    let val = kv[2].trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    result[key] = val.trim();
  }
  return result;
}

function normalizeLevel(level: unknown): ContributionLevel {
  switch (level) {
    case "FIRST_QUARTILE":
    case "SECOND_QUARTILE":
    case "THIRD_QUARTILE":
    case "FOURTH_QUARTILE":
    case "NONE":
      return level;
    default:
      return "NONE";
  }
}

const app = new Hono<{ Bindings: Env }>();

// Global security headers middleware
app.use("*", async (c, next) => {
  await next();
  c.header("X-Content-Type-Options", "nosniff");
  c.header("X-Frame-Options", "DENY");
  c.header("Referrer-Policy", "strict-origin-when-cross-origin");
  c.header("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
});

app.get("/api/health", (c) => {
  return c.json({
    status: "ok",
    timestamp: new Date().toISOString(),
  });
});

app.get("/api/github/contributions", async (c) => {
  const cache = caches.default;
  const cacheKey = new Request(c.req.url, { method: "GET" });
  const cached = await cache.match(cacheKey);
  if (cached) {
    return cached;
  }

  const token = c.env.GITHUB_TOKEN?.trim();
  if (!token) {
    console.error(
      JSON.stringify({
        event: "github_contributions_error",
        reason: "GITHUB_TOKEN secret is missing",
      })
    );
    return c.json({ error: "GitHub token not configured" }, 503);
  }

  const username = c.env.GITHUB_USERNAME?.trim() || "Mani-QA";
  const to = new Date();
  const from = new Date(to.getTime() - 365 * 24 * 60 * 60 * 1000);

  let upstreamRes: Response;
  try {
    upstreamRes = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
        "User-Agent": "ManiG.dev-Worker",
      },
      body: JSON.stringify({
        query: GITHUB_CONTRIBUTIONS_QUERY,
        variables: {
          login: username,
          from: from.toISOString(),
          to: to.toISOString(),
        },
      }),
    });
  } catch (err) {
    console.error(
      JSON.stringify({
        event: "github_graphql_fetch_failed",
        error: err instanceof Error ? err.message : String(err),
      })
    );
    return c.json({ error: "Failed to reach GitHub API" }, 502);
  }

  if (!upstreamRes.ok) {
    console.error(
      JSON.stringify({
        event: "github_graphql_http_error",
        status: upstreamRes.status,
      })
    );
    return c.json({ error: "Upstream GitHub API error" }, 502);
  }

  let payload: GitHubGraphQLResponse;
  try {
    payload = (await upstreamRes.json()) as GitHubGraphQLResponse;
  } catch (err) {
    console.error(
      JSON.stringify({
        event: "github_graphql_parse_error",
        error: err instanceof Error ? err.message : String(err),
      })
    );
    return c.json({ error: "Invalid GitHub API response" }, 502);
  }

  if (payload.errors?.length || !payload.data?.user?.contributionsCollection?.contributionCalendar) {
    console.error(
      JSON.stringify({
        event: "github_graphql_payload_error",
        errors: payload.errors?.map((e) => e.message) ?? ["Missing contributionCalendar"],
      })
    );
    return c.json({ error: "Unable to load GitHub contributions" }, 502);
  }

  const collection = payload.data.user.contributionsCollection;
  const calendar = collection.contributionCalendar!;

  // Map YYYY-MM-DD -> Set of public repository nameWithOwner strings
  const reposByDate = new Map<string, Set<string>>();
  for (const repoEntry of collection.commitContributionsByRepository ?? []) {
    if (!repoEntry?.repository || repoEntry.repository.isPrivate) {
      continue;
    }
    const repoName = repoEntry.repository.nameWithOwner;
    if (!repoName) continue;

    for (const node of repoEntry.contributions?.nodes ?? []) {
      if (!node?.occurredAt || (node.commitCount ?? 0) <= 0) continue;
      const dateKey = node.occurredAt.slice(0, 10);
      if (!/^\d{4}-\d{2}-\d{2}$/.test(dateKey)) continue;
      let repoSet = reposByDate.get(dateKey);
      if (!repoSet) {
        repoSet = new Set<string>();
        reposByDate.set(dateKey, repoSet);
      }
      repoSet.add(repoName);
    }
  }

  const weeks = (calendar.weeks ?? []).map((week) =>
    (week.contributionDays ?? []).map((day) => ({
      date: day.date,
      count: day.contributionCount ?? 0,
      level: normalizeLevel(day.contributionLevel),
      repos: Array.from(reposByDate.get(day.date) ?? []).sort(),
    }))
  );

  const responseBody = {
    username,
    totalContributions: calendar.totalContributions ?? 0,
    updatedAt: new Date().toISOString(),
    weeks,
  };

  const jsonResponse = c.json(responseBody, 200, {
    "Cache-Control": "public, max-age=1800, s-maxage=1800",
  });

  c.executionCtx.waitUntil(cache.put(cacheKey, jsonResponse.clone()));
  return jsonResponse;
});

app.get("/api/blog/latest", async (c) => {
  const cache = caches.default;
  const cacheKey = new Request(c.req.url, { method: "GET" });
  const cached = await cache.match(cacheKey);
  if (cached) {
    return cached;
  }

  const [microblogRes, multiblogRes] = await Promise.allSettled([
    c.env.MICROBLOG_DB.prepare(
      `SELECT slug, title, cover_image_url, image_url, published_at, created_at
       FROM posts
       WHERE draft = 0
       ORDER BY datetime(COALESCE(published_at, created_at)) DESC
       LIMIT 25`
    ).all<MicroblogPostRow>(),
    c.env.MULTIBLOG_DB.prepare(
      `SELECT b.domain, b.name, b.hero_image, a.slug, a.title, a.markdown_content, a.published_at
       FROM articles a
       JOIN blogs b ON b.id = a.blog_id
       WHERE a.status = 'published'
         AND b.domain IN ('moneyblog.site', 'canadavisa.pro', 'k6.wiki', 'bankingblog.net', 'thuriha.com')
       ORDER BY a.published_at DESC
       LIMIT 45`
    ).all<MultiblogArticleRow>(),
  ]);

  const combined: NormalizedBlogPost[] = [];

  if (microblogRes.status === "fulfilled") {
    const baseOrigin = "https://blog.manig.dev";
    for (const row of microblogRes.value.results ?? []) {
      const url = sanitizeHttpsUrl(`/${encodeURIComponent(row.slug)}`, baseOrigin);
      if (!url) continue;
      const rawThumb = row.cover_image_url || row.image_url;
      const thumbnailUrl =
        sanitizeHttpsUrl(rawThumb, baseOrigin) ||
        `${baseOrigin}/og-default.png`;
      const timestampMs =
        parseSqlTimestampMs(row.published_at) || parseSqlTimestampMs(row.created_at);
      if (!timestampMs) continue;

      combined.push({
        id: `microblog:${row.slug}`,
        title: row.title,
        url,
        thumbnailUrl,
        blogName: "Blog.ManiG.dev",
        blogDomain: "blog.manig.dev",
        publishedAt: new Date(timestampMs).toISOString(),
        timestampMs,
      });
    }
  } else {
    console.error(
      JSON.stringify({
        event: "blog_latest_microblog_error",
        error: String(microblogRes.reason),
      })
    );
  }

  if (multiblogRes.status === "fulfilled") {
    for (const row of multiblogRes.value.results ?? []) {
      const domain = String(row.domain || "").trim().toLowerCase();
      if (!domain) continue;
      const baseOrigin = `https://${domain}`;
      const path = LEGACY_POST_HOSTS.has(domain)
        ? `/${encodeURIComponent(row.slug)}`
        : `/posts/${encodeURIComponent(row.slug)}`;
      const url = sanitizeHttpsUrl(path, baseOrigin);
      if (!url) continue;

      const fm = parseFrontmatter(row.markdown_content);
      const rawCover = fm.coverImage || "";
      const fallbackHero = row.hero_image
        ? sanitizeHttpsUrl(row.hero_image, baseOrigin)
        : domain === "canadavisa.pro"
          ? "https://canadavisa.pro/og-image.png"
          : "";
      const thumbnailUrl =
        sanitizeHttpsUrl(rawCover, baseOrigin) || fallbackHero;

      const fmDate = fm.pubDate || fm.date || "";
      let timestampMs = 0;
      if (/^\d{4}-\d{2}-\d{2}/.test(fmDate)) {
        const parsed = Date.parse(`${fmDate.slice(0, 10)}T12:00:00Z`);
        if (Number.isFinite(parsed)) timestampMs = parsed;
      }
      if (!timestampMs && Number.isFinite(row.published_at)) {
        timestampMs = row.published_at * 1000;
      }
      if (!timestampMs) continue;

      combined.push({
        id: `${domain}:${row.slug}`,
        title: row.title,
        url,
        thumbnailUrl,
        blogName: row.name?.trim() || domain,
        blogDomain: domain,
        publishedAt: new Date(timestampMs).toISOString(),
        timestampMs,
      });
    }
  } else {
    console.error(
      JSON.stringify({
        event: "blog_latest_multiblog_error",
        error: String(multiblogRes.reason),
      })
    );
  }

  if (microblogRes.status === "rejected" && multiblogRes.status === "rejected") {
    return c.json({ error: "Unable to query blog databases" }, 502);
  }

  combined.sort((a, b) => b.timestampMs - a.timestampMs);

  // Balanced latest: max 4 posts per blog domain, target 11 total
  const TARGET = 11;
  const MAX_PER_BLOG = 4;
  const selected: NormalizedBlogPost[] = [];
  const selectedIds = new Set<string>();
  const domainCounts = new Map<string, number>();

  for (const post of combined) {
    if (selected.length >= TARGET) break;
    const count = domainCounts.get(post.blogDomain) ?? 0;
    if (count >= MAX_PER_BLOG) continue;
    selected.push(post);
    selectedIds.add(post.id);
    domainCounts.set(post.blogDomain, count + 1);
  }

  if (selected.length < TARGET) {
    for (const post of combined) {
      if (selected.length >= TARGET) break;
      if (selectedIds.has(post.id)) continue;
      selected.push(post);
      selectedIds.add(post.id);
    }
  }

  const posts = selected.map((post) => ({
    id: post.id,
    title: post.title,
    url: post.url,
    thumbnailUrl: post.thumbnailUrl,
    blogName: post.blogName,
    blogDomain: post.blogDomain,
    publishedAt: post.publishedAt,
  }));

  const jsonResponse = c.json(
    {
      posts,
      updatedAt: new Date().toISOString(),
    },
    200,
    {
      "Cache-Control": "public, max-age=600, s-maxage=600",
    }
  );

  c.executionCtx.waitUntil(cache.put(cacheKey, jsonResponse.clone()));
  return jsonResponse;
});

app.all("/api/*", (c) => {
  return c.json({ error: "Not found" }, 404);
});

app.all("*", async (c) => {
  const url = new URL(c.req.url);
  const pathname = url.pathname;

  let response = await c.env.STATIC_ASSETS.fetch(c.req.raw);

  // Serve index.html for SPA routes without a file extension
  if (response.status === 404 && !pathname.split("/").pop()?.includes(".")) {
    const indexRequest = new Request(new URL("/index.html", url.origin), c.req.raw);
    response = await c.env.STATIC_ASSETS.fetch(indexRequest);
  }

  response = new Response(response.body, response);

  if (pathname.startsWith("/assets/") || /\.[a-f0-9]{8}\./i.test(pathname)) {
    response.headers.set("Cache-Control", "public, max-age=31536000, immutable");
  } else if (pathname.endsWith(".html") || pathname === "/") {
    response.headers.set("Cache-Control", "public, max-age=0, must-revalidate");
  } else if (/\.(jpg|jpeg|png|gif|webp|svg|ico|woff|woff2|ttf|eot)$/i.test(pathname)) {
    response.headers.set(
      "Cache-Control",
      "public, max-age=3600, stale-while-revalidate=86400"
    );
  } else {
    response.headers.set("Cache-Control", "public, max-age=3600");
  }

  return response;
});

export default app;
