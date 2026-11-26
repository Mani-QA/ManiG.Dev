import { ProjectCard } from "./ProjectCard";
import { projects } from "@/data/projects";

export function ProjectsGrid() {
  return (
    <>
      <section id="projects" className="px-4 py-4 md:py-8">
        <div className="mx-auto max-w-[840px]">
          <div className="mb-5 text-left md:mb-6">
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
              <h2 className="font-display text-[0.9375rem] font-medium tracking-[-0.01em] text-foreground sm:text-base">
                Projects
              </h2>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              A portfolio of websites I built and maintain across tech, personal finance, and immigration.
            </p>
          </div>

          <div className="flex flex-col gap-7 md:gap-10">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-4 md:py-8">
        <div className="mx-auto max-w-[840px]">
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
