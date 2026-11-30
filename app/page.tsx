import type { Metadata } from "next";
import Link from "next/link";
import { profile, skillStrip } from "@/data/profile";

export const metadata: Metadata = {
  description:
    "Entry-level data analyst based remotely. Mololuwa Ajiteru (Molo) works with feedback, support data, and spreadsheets, and explains what the data shows.",
};

export default function HomePage() {
  return (
    <main id="content">
      <section className="mx-auto max-w-5xl px-5 pt-14 pb-10 sm:pt-20">
        <p className="text-sm font-semibold tracking-wide text-accent uppercase">
          {profile.title} · {profile.level} · {profile.location}
        </p>
        <h1 className="mt-4 max-w-3xl font-display text-5xl leading-none font-semibold text-fg sm:text-6xl">
          {profile.name}
        </h1>
        <p className="mt-3 font-display text-2xl text-muted">Goes by {profile.shortName}</p>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-fg">{profile.value}</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/projects"
            className="inline-flex min-h-11 items-center justify-center rounded-full bg-primary px-5 text-sm font-semibold text-primary-fg transition-opacity duration-200 hover:opacity-90"
          >
            View Projects
          </Link>
          <Link
            href="/contact"
            className="inline-flex min-h-11 items-center justify-center rounded-full border border-border bg-surface px-5 text-sm font-semibold text-fg transition-colors duration-200 hover:border-primary"
          >
            Contact Me
          </Link>
        </div>
        <dl className="mt-12 grid gap-4 border-t border-border pt-8 sm:grid-cols-3">
          <div>
            <dt className="text-xs font-semibold tracking-wide text-accent uppercase">Study</dt>
            <dd className="mt-1 text-sm text-fg">Computer Science, Federal University Oye-Ekiti</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold tracking-wide text-accent uppercase">Before analysis</dt>
            <dd className="mt-1 text-sm text-fg">2+ years remote support and virtual assistance</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold tracking-wide text-accent uppercase">Final-year work</dt>
            <dd className="mt-1 text-sm text-fg">NLP and sentiment analysis of student feedback</dd>
          </div>
        </dl>
      </section>
      <section className="border-t border-border bg-surface" aria-label="Skills">
        <div className="mx-auto max-w-5xl px-5 py-6">
          <h2 className="text-xs font-semibold tracking-wide text-muted uppercase">Skills</h2>
          <ul className="mt-3 flex gap-2 overflow-x-auto pb-1">
            {skillStrip.map((skill) => (
              <li
                key={skill}
                className="shrink-0 rounded-full border border-border bg-chip px-3 py-2 text-sm font-medium text-fg"
              >
                {skill}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
