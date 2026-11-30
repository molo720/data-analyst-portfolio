import type { Metadata } from "next";
import { ProjectCard } from "@/components/project-card";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Projects by Mololuwa Ajiteru: an NLP lecturer-evaluation study, a campus lost-and-found web app, and two analyses marked coming soon.",
};

export default function ProjectsPage() {
  return (
    <main id="content" className="mx-auto max-w-5xl px-5 py-14 sm:py-16">
      <p className="text-sm font-semibold tracking-wide text-accent uppercase">Work</p>
      <h1 className="mt-3 font-display text-4xl font-semibold text-fg sm:text-5xl">Projects</h1>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
        Two projects are from school. Two are marked coming soon so nothing here pretends to be finished.
        Numbers say [add result] until a real measurement exists.
      </p>
      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </main>
  );
}
