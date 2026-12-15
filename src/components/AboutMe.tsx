const focusAreas = [
  {
    title: "Agile Leadership",
    detail: "Shipping across compliance, banking, aerospace, ecommerce, and computer vision.",
  },
  {
    title: "Playwright & APIs",
    detail: "End-to-end UI and API test automation frameworks built for fast release cycles.",
  },
  {
    title: "Cloudflare Edge",
    detail: "Full-stack edge applications powered by Workers, Hono, D1, R2, and React.",
  },
  {
    title: "AI & Code Review",
    detail: "Engineering quality standards backed by AI-assisted reviews and automation.",
  },
];

export function AboutMe() {
  return (
    <section id="about" aria-labelledby="about-heading" className="px-4 py-6 md:py-10">
      <div className="mx-auto max-w-[1100px]">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[1.05fr_1fr] lg:gap-12">
          <div>
            <h2
              id="about-heading"
              className="mb-4 font-display text-2xl font-bold tracking-[-0.02em] text-foreground md:text-[1.75rem]"
            >
              About
            </h2>

            <p className="max-w-[62ch] text-base leading-relaxed text-muted-foreground">
              Senior Engineering Manager. I&apos;ve shipped software across compliance, banking,
              aerospace, ecommerce, and computer vision. I lead on quality: agile delivery, code
              standards, AI-assisted reviews, and automation with Playwright and APIs. I build edge
              apps with React, Cloudflare Workers, D1, R2, and Hono.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            {focusAreas.map((area) => (
              <div
                key={area.title}
                className="rounded-xl border border-border/70 bg-card/60 p-4 transition-colors hover:border-primary/40"
              >
                <div className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-primary">
                  {area.title}
                </div>
                <p className="mt-1.5 text-sm leading-snug text-muted-foreground">
                  {area.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
