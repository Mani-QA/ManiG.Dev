# ManiG.dev

Personal engineering portfolio and edge hub for **Manivannan Gajendran**, built and deployed as a single Cloudflare Worker serving a React + Vite frontend alongside Hono API endpoints.

## Functional Features

- **Redesigned Hero & Identity Showcase**: Asymmetric above-the-fold layout featuring an edge status badge, display headline, primary navigation CTAs, and portrait card alongside quick navigation links (`About`, `Activity`, `Projects`, `Blog`, `GitHub`).
- **About & Engineering Focus**: Editorial overview paired with a 2×2 focus matrix covering Agile Leadership, Playwright & APIs, Cloudflare Edge, and AI & Code Review.
- **Live GitHub Contributions Heatmap**: Fetches trailing 365-day contribution totals, daily contribution levels, and public repository commit activity directly from GitHub's GraphQL API via `/api/github/contributions`. Hovering or focusing any square displays the UTC date, count, and public repository links (private repositories are filtered out server-side).
- **Projects Portfolio with Browser Previews**: Showcases 8 edge-deployed projects (`TestCase.Pro`, `QADemo.com`, `CanadaVisa.pro`, `Dhux.com`, `MoneyBlog.site`, `Blog.ManiG.dev`, `JobPortal.ManiG.dev`, `Moltbook.ManiG.dev`) with live `1280×720` screenshots, descriptions, key capabilities, and technology tags.
- **Latest Blog Posts Grid**: Aggregates published articles from `Microblog` (`blog.manig.dev`) and `MultiBlog` (`moneyblog.site`, `canadavisa.pro`, `k6.wiki`, `bankingblog.net`, `thuriha.com`) via `/api/blog/latest`. Displays 11 balanced posts (capped at 4 per blog) in a 1 featured + 4 stacked + 6 grid layout showing thumbnail image, blog title, source blog name, and publication date, linking directly to each live article.

## User Guide

1. **Browse Sections**: Use the top navigation bar (`About`, `Activity`, `Projects`, `Blog`) or the Hero CTAs (`Explore Projects`, `Latest Writing`) to jump directly to any section.
2. **Inspect GitHub Activity**: Hover over or keyboard-focus any cell in the contributions heatmap to view the exact contribution count and public repositories committed to on that date. Click a non-empty cell to open the corresponding repository or profile on GitHub.
3. **Explore Edge Projects**: Click a project's browser preview or **Live** button to open the deployed application, or click **GitHub** to inspect open-source repositories.
4. **Read Latest Blog Posts**: Click any card in the **Latest Blog Posts** grid to open the full article directly on its publishing domain (`blog.manig.dev`, `moneyblog.site`, `canadavisa.pro`, `k6.wiki`, etc.).

### Local Development & Deployment

```powershell
# Install dependencies
npm install

# Type-check frontend, worker, and lint
npm run build
npx tsc -p tsconfig.worker.json --noEmit
npm run lint

# Configure GitHub token secret (required for /api/github/contributions)
gh auth token | npx wrangler secret put GITHUB_TOKEN

# Deploy single Worker + static assets to Cloudflare
npx wrangler deploy
```

For local `wrangler dev`, create a gitignored `.dev.vars` file with `GITHUB_TOKEN=<your-token>`.

## Architecture Information

```
Browser Request
   │
   ▼
Cloudflare Worker (Hono — src/worker.ts)
   ├── /assets/*, /projects/*  ──► Static Assets Edge Binding (STATIC_ASSETS)
   ├── /api/health             ──► Worker health JSON
   ├── /api/github/contributions ──► Cache API (30m) ──► GitHub GraphQL API (GITHUB_TOKEN secret)
   ├── /api/blog/latest        ──► Cache API (10m) ──► D1: MICROBLOG_DB (blog-db)
   │                                              └──► D1: MULTIBLOG_DB (multi-tenant-blog-db)
   └── /* (HTML / SPA fallback) ──► STATIC_ASSETS + Security & Cache-Control headers
```

- **Single-Worker Deployment**: `wrangler.json` configures `src/worker.ts` as the Worker entrypoint with `assets.run_worker_first` enabled for `/api/*`, `/`, and `/index.html`, ensuring API requests and document headers pass through Hono while content-hashed Vite bundles serve directly from Cloudflare's edge asset cache.
- **Database Access (Read-Only)**:
  - `MICROBLOG_DB` (`blog-db`): Queries `posts` where `draft = 0`, resolving `https://blog.manig.dev/<slug>` URLs and cover thumbnails.
  - `MULTIBLOG_DB` (`multi-tenant-blog-db`): Joins `articles` (`status = 'published'`) with `blogs`, parsing YAML frontmatter (`coverImage`, `pubDate`) and resolving canonical URLs per tenant host (`/<slug>` for legacy hosts vs `/posts/<slug>`).
- **Security & Caching**: Global middleware attaches `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, and `Permissions-Policy`. All outbound URLs are sanitized to `https:`. Private GitHub repositories (`isPrivate: true`) are stripped before caching or returning JSON.

## Tech Stack

- **Runtime & Routing**: Cloudflare Workers, Hono (`4.x`)
- **Frontend**: React `19`, TypeScript, Vite `7`, Tailwind CSS `4`, Lucide Icons
- **Databases & External APIs**: Cloudflare D1 (`blog-db`, `multi-tenant-blog-db`), GitHub GraphQL API
- **Cache & Observability**: Cloudflare Cache API (`caches.default`), Cloudflare Workers Logs & Traces

## Pending Features and Roadmap

- **Local Vite Dev Proxy**: Configure Vite dev proxy or run `wrangler dev` with `.dev.vars` so `/api/*` endpoints work seamlessly during frontend-only `vite` sessions.
- **Automated Screenshot Refresh**: Add a scheduled workflow or script to periodically refresh `/public/projects/*.png` previews as sub-projects evolve.
- **RSS / JSON Feed Aggregation Endpoint**: Expose an optional `/feed.json` or RSS endpoint backed by `/api/blog/latest` for subscribers wanting a unified feed across all ManiG properties.
- **GitHub Token Rotation Reminder**: Periodically refresh the `GITHUB_TOKEN` Worker secret or switch to a fine-grained PAT / GitHub App token with `read:user` scope only.
