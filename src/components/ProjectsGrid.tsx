import { ProjectCard } from "./ProjectCard";
import { projects } from "@/data/projects";

export function ProjectsGrid() {
  return (
    <>
      <section id="projects" className="px-4 py-16 md:py-32">
        <div className="mx-auto max-w-[1100px]">
          <span className="mb-4 block font-mono text-xs uppercase tracking-[0.05em] text-muted-foreground">
            03 · Projects
          </span>
          <div className="mb-12 text-left">
            <h2 className="mb-4 font-display text-3xl font-bold tracking-[-0.03em] md:text-[2rem]">
              Projects
            </h2>
            <p className="max-w-[600px] text-muted-foreground">
              A portfolio of websites I built and maintain. My blogs cover the
              things I'm passionate about: tech, personal finance, and
              immigration.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-16 md:py-32">
        <div className="mx-auto max-w-[1100px]">
          <span className="mb-4 block font-mono text-xs uppercase tracking-[0.05em] text-muted-foreground">
            04 · Stats
          </span>
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            <div className="border-t border-border pt-6">
              <div className="mb-2 flex items-center font-display text-3xl font-bold md:text-[2rem]">
                {projects.length}
              </div>
              <div className="font-mono text-sm text-muted-foreground">
                Websites
              </div>
            </div>

            <div className="border-t border-border pt-6">
              <div className="mb-2 flex items-center font-display text-3xl font-bold md:text-[2rem]">
                100%
              </div>
              <div className="font-mono text-sm text-muted-foreground">
                Edge-deployed
              </div>
            </div>

            <div className="border-t border-border pt-6">
              <div className="mb-2 flex items-center font-display text-3xl font-bold md:text-[2rem]">
                &lt;100ms
              </div>
              <div className="font-mono text-sm text-muted-foreground">
                Latency
              </div>
            </div>

            <div className="border-t border-border pt-6">
              <div className="mb-2 flex items-center font-display text-3xl font-bold md:text-[2rem]">
                <span className="mr-3 h-2 w-2 animate-pulse rounded-full bg-primary" />
                Live
              </div>
              <div className="font-mono text-sm text-muted-foreground">
                Actively building
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
