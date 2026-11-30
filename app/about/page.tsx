import type { Metadata } from "next";
import { education, experience, profile, skillGroups } from "@/data/profile";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Mololuwa Ajiteru (Molo): computer science graduate of Federal University Oye-Ekiti, entry-level data analyst, with remote customer support experience.",
};

export default function AboutPage() {
  return (
    <main id="content" className="mx-auto max-w-5xl px-5 py-14 sm:py-16">
      <p className="text-sm font-semibold tracking-wide text-accent uppercase">About</p>
      <h1 className="mt-3 font-display text-4xl font-semibold text-fg sm:text-5xl">{profile.shortName}</h1>
      <div className="mt-6 max-w-2xl space-y-4 text-base leading-relaxed text-fg">
        <p>
          I am {profile.name}, a computer science graduate from {education.school}, with a focus on data
          analytics. I work remotely and I am looking at entry-level data analyst work.
        </p>
        <p>
          For over two years I did customer support and virtual assistant work for US-based clients. That
          trained the part of analysis people skip: write clearly, track the detail, and do not dress up a
          gap as a result.
        </p>
        <p>
          My final-year project used natural language processing and sentiment analysis on student feedback
          about lecturers. I speak {profile.languages.join(", ")}.
        </p>
      </div>

      <section className="mt-12" aria-labelledby="education-heading">
        <h2 id="education-heading" className="font-display text-2xl font-semibold text-fg">
          Education
        </h2>
        <article className="mt-4 rounded-2xl border border-border bg-surface p-5">
          <h3 className="text-lg font-semibold text-fg">{education.degree}</h3>
          <p className="mt-1 text-sm text-muted">{education.school}</p>
          <p className="mt-3 text-sm text-fg">{education.focus}</p>
          <p className="mt-2 text-sm text-fg">{education.project}</p>
        </article>
      </section>

      <section className="mt-12" aria-labelledby="experience-heading">
        <h2 id="experience-heading" className="font-display text-2xl font-semibold text-fg">
          Work experience
        </h2>
        <article className="mt-4 rounded-2xl border border-border bg-surface p-5">
          <h3 className="text-lg font-semibold text-fg">{experience.role}</h3>
          <p className="mt-1 text-sm text-muted">
            {experience.where} · {experience.time}
          </p>
          <ul className="mt-4 space-y-2 text-sm leading-relaxed text-fg">
            {experience.points.map((point) => (
              <li key={point} className="flex gap-2">
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </article>
      </section>

      <section className="mt-12" aria-labelledby="skills-heading">
        <h2 id="skills-heading" className="font-display text-2xl font-semibold text-fg">
          Skills
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {skillGroups.map((group) => (
            <article key={group.category} className="rounded-2xl border border-border bg-surface p-5">
              <h3 className="text-sm font-semibold tracking-wide text-accent uppercase">{group.category}</h3>
              <ul className="mt-3 space-y-2 text-sm text-fg">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
