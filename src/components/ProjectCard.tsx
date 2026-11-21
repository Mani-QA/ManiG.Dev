import type { Project } from "@/data/projects";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <div className="relative flex flex-col rounded-xl border border-border bg-card p-8">
      <div className="mb-4 flex items-start justify-between">
        <div>
          <span className="mb-2 block font-mono text-xs text-muted-foreground uppercase">
            {project.category}
          </span>
          <h3 className="font-display text-2xl font-bold tracking-[-0.02em]">
            {project.title}
          </h3>
        </div>
        {project.featured && (
          <span className="rounded-full border border-primary px-2 py-0.5 font-mono text-[0.625rem] uppercase text-primary">
            FEATURED
          </span>
        )}
      </div>

      <p className="mb-6 flex-grow text-muted-foreground leading-relaxed">
        {project.description}
      </p>

      <div className="flex gap-4 font-mono text-sm">
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center text-primary transition-colors hover:text-primary/80"
        >
          Live Demo
        </a>
        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center border-b border-border pb-[2px] text-foreground transition-colors hover:border-primary"
          >
            GitHub
          </a>
        )}
      </div>
    </div>
  );
}
