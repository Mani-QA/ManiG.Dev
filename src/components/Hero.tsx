import { ArrowDownRight, BookOpen, Github } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden px-4 pb-10 pt-24 md:pb-14 md:pt-24">
      {/* Subtle radial teal atmosphere + architectural grid */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)",
            backgroundSize: "56px 56px",
            maskImage: "radial-gradient(ellipse 75% 70% at 50% 35%, #000 35%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 75% 70% at 50% 35%, #000 35%, transparent 100%)",
          }}
        />
        <div className="absolute left-1/2 top-[-180px] h-[640px] w-full max-w-[1040px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(45,212,191,0.09)_0%,rgba(11,14,20,0)_62%)]" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1100px]">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:gap-12">
          {/* Left column: strict 4-element stack */}
          <div className="flex flex-col items-start text-left">
            <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-primary/25 bg-primary/8 px-3 py-1 font-mono text-xs uppercase tracking-[0.12em] text-primary">
              <span className="h-2 w-2 animate-pulse rounded-full bg-primary" aria-hidden="true" />
              <span>LIVE ON CLOUDFLARE EDGE · 8 APPS</span>
            </div>

            <h1 className="mb-5 font-display text-[2.125rem] font-bold leading-[1.08] tracking-[-0.03em] text-foreground sm:text-[2.75rem] lg:text-[2.85rem]">
              Building at the Edge.
              <span className="mt-1 block text-primary">One product at a time.</span>
            </h1>

            <p className="mb-8 max-w-[54ch] text-base leading-relaxed text-muted-foreground sm:text-lg">
              Senior Engineering Manager shipping test automation platforms, serverless apps, and independent technical publications on Cloudflare Workers.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-[transform,opacity] hover:opacity-95 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                <span>Explore Projects</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#blog"
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg border border-border bg-card/70 px-5 py-2.5 text-sm font-medium text-foreground transition-[border-color,color,transform] hover:border-primary/60 hover:text-primary active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                <span>Latest Writing</span>
              </a>
            </div>
          </div>

          {/* Right column: Portrait identity frame */}
          <div className="relative mx-auto w-full max-w-[340px] lg:max-w-none">
            <div className="relative rounded-2xl border border-border/80 bg-card/85 p-3 shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
              {/* Architectural corner reticle ticks */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -left-px -top-px h-3 w-3 rounded-tl-2xl border-l-2 border-t-2 border-primary/80"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-px -top-px h-3 w-3 rounded-tr-2xl border-r-2 border-t-2 border-primary/80"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-px -left-px h-3 w-3 rounded-bl-2xl border-b-2 border-l-2 border-primary/80"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-px -right-px h-3 w-3 rounded-br-2xl border-b-2 border-r-2 border-primary/80"
              />

              <div className="overflow-hidden rounded-xl bg-secondary/40">
                <img
                  src="/profile.jpeg"
                  alt="Manivannan Gajendran"
                  width={400}
                  height={400}
                  fetchPriority="high"
                  decoding="async"
                  className="aspect-square w-full object-cover object-top"
                />
              </div>

              <div className="mt-3 flex items-center justify-between gap-2 px-1 pb-0.5">
                <div className="min-w-0">
                  <div className="truncate font-display text-base font-bold text-foreground">
                    Manivannan Gajendran
                  </div>
                  <div className="truncate font-mono text-xs text-primary">
                    Senior Engineering Manager
                  </div>
                </div>

                <a
                  href="https://github.com/Mani-QA"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Manivannan Gajendran on GitHub"
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border/70 bg-background/70 text-muted-foreground transition-colors hover:border-primary/60 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
