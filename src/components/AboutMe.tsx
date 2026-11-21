export function AboutMe() {
  return (
    <section id="about" className="px-4 py-16 md:py-32">
      <div className="mx-auto max-w-[1100px]">
        <span className="mb-4 block font-mono text-xs uppercase tracking-[0.05em] text-muted-foreground">
          01 · About
        </span>
        <div className="grid grid-cols-1 items-start gap-12 md:grid-cols-[300px_1fr]">
          {/* Profile Image */}
          <img
            src="/profile.jpeg"
            alt="Manivannan Gajendran"
            className="w-full max-w-[300px] aspect-square rounded-lg border border-border object-cover"
          />

          {/* Content */}
          <div className="flex flex-col">
            <h2 className="mb-2 font-display text-3xl font-bold tracking-[-0.02em] md:text-[2rem]">
              Manivannan Gajendran
            </h2>
            <div className="mb-6 font-mono text-sm text-primary">
              Senior Engineering Manager
            </div>

            <p className="mb-8 text-base leading-relaxed text-muted-foreground">
              Senior Engineering Manager. I've shipped software across compliance, banking, aerospace, ecommerce, and computer vision. I lead on quality: agile delivery, code standards, AI-assisted reviews, and automation with Playwright and APIs. I build edge apps with React, Cloudflare Workers, D1, R2, and Hono.
            </p>

            <div className="font-mono text-[0.8rem] text-muted-foreground">
              Agile Leadership · Playwright / API · Cloudflare Edge · AI &amp; Code Review
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
