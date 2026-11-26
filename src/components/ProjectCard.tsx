import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";

interface ProjectCardProps {
  project: Project;
}

function getDisplayDomain(url: string): string {
  return url.replace(/^https?:\/\//, "").replace(/\/$/, "");
}

export function ProjectCard({ project }: ProjectCardProps) {
  const [imageError, setImageError] = useState(false);
  const domain = getDisplayDomain(project.url);

  return (
    <article className="rounded-[18px] border border-border bg-card p-4 shadow-[0_8px_28px_rgba(0,0,0,0.28)] transition-[border-color,box-shadow] duration-200 hover:border-primary/40 hover:shadow-[0_14px_38px_rgba(0,0,0,0.45)] sm:p-6 md:p-7">
      <div className="grid grid-cols-1 items-start gap-5 md:grid-cols-[1.08fr_1fr] md:gap-7">
        {/* Left: Browser-mockup screenshot frame */}
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${project.title}`}
          className="group block min-w-0 overflow-hidden rounded-[12px] border border-border/80 bg-background shadow-[0_8px_24px_rgba(0,0,0,0.35)] transition-colors hover:border-primary/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          {/* Browser top bar */}
          <div className="grid grid-cols-[auto_1fr_auto] items-center gap-2 border-b border-border/70 bg-secondary/70 px-3 py-2">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2 w-2 rounded-full bg-[#ff5f56]/70" />
              <span className="h-2 w-2 rounded-full bg-[#ffbd2e]/70" />
              <span className="h-2 w-2 rounded-full bg-[#27c93f]/70" />
            </div>
            <div className="mx-auto max-w-full truncate rounded-full border border-border/60 bg-background/85 px-2.5 py-0.5 font-mono text-[10px] text-muted-foreground">
              {domain}
            </div>
            <div className="w-[34px]" aria-hidden="true" />
          </div>

          {/* Screenshot viewport */}
          <div className="relative aspect-[16/9] w-full overflow-hidden bg-background">
            {imageError ? (
              <div className="flex h-full w-full items-center justify-center bg-secondary/40 px-4 text-center font-mono text-xs text-muted-foreground">
                {domain}
              </div>
            ) : (
              <img
                src={project.image}
                alt={`${project.title} screenshot`}
                loading="lazy"
                decoding="async"
                onError={() => setImageError(true)}
                className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
              />
            )}
          </div>
        </a>

        {/* Right: Project metadata, description, features, and mono tech line */}
        <div className="flex min-w-0 flex-col">
          <span className="font-mono text-[0.6875rem] uppercase tracking-[0.08em] text-muted-foreground">
            {project.category}
          </span>

          <div className="mt-1.5 flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
            <h3 className="min-w-0 break-words font-display text-xl font-bold leading-tight tracking-[-0.02em] text-foreground sm:text-[1.3125rem]">
              {project.title}
            </h3>

            <div className="flex shrink-0 items-center gap-2">
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-md border border-primary/45 bg-primary/10 px-2.5 py-1 font-mono text-xs font-medium text-primary transition-colors hover:border-primary hover:bg-primary/15"
              >
                Live
                <ArrowUpRight className="h-3 w-3" />
              </a>
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center rounded-md border border-border bg-secondary/40 px-2.5 py-1 font-mono text-xs font-medium text-foreground transition-colors hover:border-primary/60 hover:text-primary"
                >
                  GitHub
                </a>
              )}
            </div>
          </div>

          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            {project.description}
          </p>

          <ul className="mt-3.5 space-y-1.5">
            {project.features.map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-2 text-[0.8125rem] leading-snug text-foreground/85"
              >
                <span
                  aria-hidden="true"
                  className="mt-[0.42rem] h-1 w-1 shrink-0 rounded-full bg-primary"
                />
                <span>{feature}</span>
              </li>
            ))}
          </ul>

          {project.tech && (
            <p className="mt-4 border-t border-border/60 pt-3 font-mono text-xs leading-relaxed text-muted-foreground">
              {project.tech}
            </p>
          )}
        </div>
      </div>
    </article>
  );
}
