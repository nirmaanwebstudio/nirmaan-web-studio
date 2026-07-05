import { projects } from "@/data/projects";
import ProjectCard from "./projects/ProjectCard";

export default function Projects() {
  return (
    <section
      id="project-section"
      className="relative w-full bg-background py-12 md:py-20 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12">
        <div className="max-w-2xl mb-20 md:mb-28">
          <span className="text-sm font-mono uppercase tracking-widest text-muted-foreground">
            Selected Work
          </span>
          <h2 className="mt-4 text-4xl sm:text-5xl md:text-6xl font-bold tracking-tighter leading-none">
            Products we&apos;re proud to have shipped.
          </h2>
          <p className="mt-6 text-muted-foreground text-base md:text-lg leading-relaxed">
            A handful of the platforms, storefronts, and tools we&apos;ve built
            end-to-end for teams who needed more than a template.
          </p>
        </div>

        <div className="flex flex-col gap-y-28 md:gap-y-36">
          {projects.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              reverse={i % 2 === 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
