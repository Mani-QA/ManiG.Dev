import { useState, useEffect, useCallback, useRef } from "react";
import type { LatestBlogPost, LatestBlogsResponse } from "@/data/contributions";

function formatBlogDate(isoDate: string): string {
  const ms = Date.parse(isoDate);
  if (!Number.isFinite(ms)) return "";
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(ms));
}

function BlogThumbnail({
  src,
  alt,
  blogName,
  className = "",
}: {
  src: string;
  alt: string;
  blogName: string;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`flex h-full w-full items-center justify-center bg-gradient-to-br from-secondary/80 via-card to-background px-4 text-center font-mono text-xs uppercase tracking-[0.08em] text-primary/80 ${className}`}
      >
        {blogName}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03] ${className}`}
    />
  );
}

export function LatestBlogPosts() {
  const [posts, setPosts] = useState<LatestBlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  const loadPosts = useCallback(async () => {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/blog/latest", { signal: controller.signal });
      if (!res.ok) {
        throw new Error(`Failed to fetch latest posts (${res.status})`);
      }
      const json = (await res.json()) as LatestBlogsResponse;
      if (!Array.isArray(json.posts)) {
        throw new Error("Invalid blog feed payload");
      }
      setPosts(json.posts);
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") return;
      setError("Could not load the latest blog posts right now.");
    } finally {
      if (!controller.signal.aborted) {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    void loadPosts();
    return () => {
      abortRef.current?.abort();
    };
  }, [loadPosts]);

  const featured = posts[0];
  const sidePosts = posts.slice(1, 5);
  const gridPosts = posts.slice(5, 11);

  return (
    <section
      id="blog"
      aria-labelledby="blog-heading"
      className="px-4 py-8 md:py-12"
    >
      <div className="mx-auto max-w-[1100px]">
        <div className="mb-6 text-left md:mb-8">
          <div className="relative inline-flex items-center px-3 py-1.5">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-0 top-0 h-2 w-2 border-l-[1.5px] border-t-[1.5px] border-primary"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-0 top-0 h-2 w-2 border-r-[1.5px] border-t-[1.5px] border-primary"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 left-0 h-2 w-2 border-b-[1.5px] border-l-[1.5px] border-primary"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 right-0 h-2 w-2 border-b-[1.5px] border-r-[1.5px] border-primary"
            />
            <h2
              id="blog-heading"
              className="font-display text-[0.9375rem] font-medium tracking-[-0.01em] text-foreground sm:text-base"
            >
              Latest Blog Posts
            </h2>
          </div>

          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Fresh articles from Blog.ManiG.dev, MoneyBlog, CanadaVisa.pro, and k6.wiki.
          </p>
        </div>

        {loading ? (
          <div aria-busy="true" aria-label="Loading latest blog posts">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.22fr_1fr]">
              <div className="overflow-hidden rounded-2xl border border-border bg-card">
                <div className="aspect-[16/10] w-full animate-pulse bg-secondary/60" />
                <div className="space-y-3 p-5 sm:p-6">
                  <div className="h-3.5 w-28 animate-pulse rounded bg-secondary/70" />
                  <div className="h-6 w-4/5 animate-pulse rounded bg-secondary/70" />
                  <div className="h-3.5 w-24 animate-pulse rounded bg-secondary/60" />
                </div>
              </div>

              <div className="flex flex-col justify-between gap-3.5">
                {Array.from({ length: 4 }, (_, idx) => (
                  <div
                    key={idx}
                    className="grid grid-cols-[116px_1fr] items-center gap-4 rounded-xl border border-border bg-card p-2.5 sm:grid-cols-[144px_1fr]"
                  >
                    <div className="aspect-[16/10] w-full animate-pulse rounded-lg bg-secondary/60" />
                    <div className="space-y-2 pr-1.5">
                      <div className="h-3 w-20 animate-pulse rounded bg-secondary/70" />
                      <div className="h-4 w-full animate-pulse rounded bg-secondary/70" />
                      <div className="h-3 w-20 animate-pulse rounded bg-secondary/60" />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }, (_, idx) => (
                <div
                  key={idx}
                  className="overflow-hidden rounded-xl border border-border bg-card"
                >
                  <div className="aspect-[16/10] w-full animate-pulse bg-secondary/60" />
                  <div className="space-y-2.5 p-4">
                    <div className="h-3 w-24 animate-pulse rounded bg-secondary/70" />
                    <div className="h-5 w-11/12 animate-pulse rounded bg-secondary/70" />
                    <div className="h-3 w-20 animate-pulse rounded bg-secondary/60" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : error ? (
          <div className="flex flex-col items-start justify-between gap-4 rounded-xl border border-border bg-card p-6 sm:flex-row sm:items-center">
            <p className="text-sm text-muted-foreground">{error}</p>
            <button
              type="button"
              onClick={() => void loadPosts()}
              className="inline-flex items-center rounded-lg border border-border bg-background px-4 py-2 font-mono text-xs font-medium text-foreground transition-colors hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              Retry
            </button>
          </div>
        ) : posts.length === 0 ? (
          <div className="rounded-xl border border-border bg-card p-6 text-sm text-muted-foreground">
            No published blog posts found.
          </div>
        ) : (
          <>
            {/* Top Featured Row: 1 Large Featured Left + 4 Compact Stacked Right */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.22fr_1fr]">
              {featured && (
                <a
                  href={featured.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-[0_8px_28px_rgba(0,0,0,0.28)] transition-[border-color,box-shadow] duration-200 hover:border-primary/45 hover:shadow-[0_14px_38px_rgba(0,0,0,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden bg-secondary/40">
                    <BlogThumbnail
                      src={featured.thumbnailUrl}
                      alt={featured.title}
                      blogName={featured.blogName}
                    />
                  </div>

                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.08em] text-primary">
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-primary"
                        aria-hidden="true"
                      />
                      {featured.blogName}
                    </span>

                    <h3 className="mt-2.5 font-display text-xl font-bold leading-snug tracking-[-0.02em] text-foreground transition-colors group-hover:text-primary sm:text-2xl">
                      {featured.title}
                    </h3>

                    <time
                      dateTime={featured.publishedAt}
                      className="mt-auto pt-4 font-mono text-xs text-muted-foreground"
                    >
                      {formatBlogDate(featured.publishedAt)}
                    </time>
                  </div>
                </a>
              )}

              {sidePosts.length > 0 && (
                <div className="flex flex-col justify-between gap-3.5">
                  {sidePosts.map((post) => (
                    <a
                      key={post.id}
                      href={post.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group grid grid-cols-[116px_1fr] items-center gap-4 rounded-xl border border-border bg-card p-2.5 transition-[border-color,box-shadow] duration-200 hover:border-primary/45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:grid-cols-[144px_1fr]"
                    >
                      <div className="aspect-[16/10] w-full overflow-hidden rounded-lg bg-secondary/40">
                        <BlogThumbnail
                          src={post.thumbnailUrl}
                          alt={post.title}
                          blogName={post.blogName}
                        />
                      </div>

                      <div className="min-w-0 pr-1.5">
                        <span className="block truncate font-mono text-[10px] uppercase tracking-[0.08em] text-primary">
                          {post.blogName}
                        </span>

                        <h3 className="mt-1 line-clamp-2 font-display text-sm font-semibold leading-snug text-foreground transition-colors group-hover:text-primary sm:text-[0.9375rem]">
                          {post.title}
                        </h3>

                        <time
                          dateTime={post.publishedAt}
                          className="mt-1.5 block font-mono text-[11px] text-muted-foreground"
                        >
                          {formatBlogDate(post.publishedAt)}
                        </time>
                      </div>
                    </a>
                  ))}
                </div>
              )}
            </div>

            {/* Bottom 3-Column Grid */}
            {gridPosts.length > 0 && (
              <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {gridPosts.map((post) => (
                  <a
                    key={post.id}
                    href={post.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card shadow-[0_6px_22px_rgba(0,0,0,0.24)] transition-[border-color,box-shadow] duration-200 hover:border-primary/45 hover:shadow-[0_12px_32px_rgba(0,0,0,0.4)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <div className="aspect-[16/10] w-full overflow-hidden bg-secondary/40">
                      <BlogThumbnail
                        src={post.thumbnailUrl}
                        alt={post.title}
                        blogName={post.blogName}
                      />
                    </div>

                    <div className="flex flex-1 flex-col p-4">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.08em] text-primary">
                        <span
                          className="h-1.5 w-1.5 rounded-full bg-primary"
                          aria-hidden="true"
                        />
                        {post.blogName}
                      </span>

                      <h3 className="mt-1.5 line-clamp-2 font-display text-base font-bold leading-snug tracking-[-0.015em] text-foreground transition-colors group-hover:text-primary">
                        {post.title}
                      </h3>

                      <time
                        dateTime={post.publishedAt}
                        className="mt-auto pt-3 font-mono text-xs text-muted-foreground"
                      >
                        {formatBlogDate(post.publishedAt)}
                      </time>
                    </div>
                  </a>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
