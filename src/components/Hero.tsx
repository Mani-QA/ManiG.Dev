import { ArrowDown } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden px-4 pb-10 pt-20 md:pb-16 md:pt-24">
      {/* Animated background elements - subtle radial teal glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-[-200px] h-[800px] w-full max-w-[1000px] -translate-x-1/2 rounded-[100%] bg-[radial-gradient(circle,rgba(45,212,191,0.05)_0%,rgba(11,14,20,0)_60%)]" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1100px] text-left">
        {/* Main heading */}
        <h1 className="mb-6 max-w-[800px] font-display text-[2rem] font-bold leading-[1.1] tracking-[-0.04em] text-foreground md:text-[4.5rem]">
          Building at the Edge
          <span className="block text-right text-primary">One Product at a Time!!</span>
        </h1>

        {/* Subtitle */}
        <p className="mb-8 max-w-[600px] text-[1.125rem] leading-relaxed text-muted-foreground">
          Apps I build and run on Cloudflare's edge network. Test automation, serverless platforms, and a few things in between.
        </p>

        {/* Status Line */}
        <div className="mb-12 flex flex-wrap items-center font-mono text-sm text-foreground">
          <span className="mr-3 h-2 w-2 animate-pulse rounded-full bg-primary" />
          live · 8 projects on the edge
        </div>

        {/* Scroll indicator */}
        <a
          href="#about"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.05em] text-muted-foreground transition-colors hover:text-primary"
        >
          Learn More
          <ArrowDown className="h-3 w-3" />
        </a>
      </div>
    </section>
  );
}
