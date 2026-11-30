import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";

function ExternalLink({ href, label }: { href: string; label: string }) {
  if (!href.startsWith("http")) {
    return (
      <span className="inline-flex min-h-11 items-center text-sm text-muted">
        {label} — add link in projects.ts
      </span>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-primary underline-offset-4 hover:underline"
    >
      {label}
      <ArrowUpRight className="size-4" aria-hidden="true" />
    </a>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  const comingSoon = project.status === "coming-soon";

  return (
    <article className="flex h-full flex-col rounded-2xl border border-border bg-surface p-5 transition-colors duration-200 hover:border-primary sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <h2 className="font-display text-2xl font-semibold leading-tight text-fg">{project.title}</h2>
        {comingSoon ? (
          <span className="shrink-0 rounded-full bg-chip px-3 py-1 text-xs font-semibold tracking-wide text-accent uppercase">
            Coming soon
          </span>
        ) : null}
      </div>
      <p className="mt-3 text-sm leading-relaxed text-muted">{project.problem}</p>
      <ul className="mt-4 flex flex-wrap gap-2" aria-label="Tools used">
        {project.tools.map((tool) => (
          <li key={tool} className="rounded-full border border-border bg-chip px-3 py-1 text-xs font-medium text-fg">
            {tool}
          </li>
        ))}
      </ul>
      <h3 className="mt-5 text-xs font-semibold tracking-wide text-accent uppercase">Key findings</h3>
      <ul className="mt-2 flex-1 space-y-2 text-sm leading-relaxed text-fg">
        {project.findings.map((finding) => (
          <li key={finding} className="flex gap-2">
            <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
            <span>{finding}</span>
          </li>
        ))}
      </ul>
      <div className="mt-5 flex flex-wrap gap-x-5 border-t border-border pt-3">
        <ExternalLink href={project.githubUrl} label="GitHub" />
        <ExternalLink href={project.demoUrl} label="Live demo" />
      </div>
    </article>
  );
}
