import type { Metadata } from "next";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Mololuwa Ajiteru (Molo), data analyst, by email at ajiterumololuwa@gmail.com or on GitHub at molo720.",
};

export default function ContactPage() {
  const ready = !profile.formspreeId.includes("YOUR_");
  const action = `https://formspree.io/f/${profile.formspreeId}`;

  return (
    <main id="content" className="mx-auto max-w-5xl px-5 py-14 sm:py-16">
      <p className="text-sm font-semibold tracking-wide text-accent uppercase">Contact</p>
      <h1 className="mt-3 font-display text-4xl font-semibold text-fg sm:text-5xl">Say hello</h1>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
        A short note is enough. I read email, and the form below goes to Formspree once the form id is set.
      </p>

      <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1fr)_16rem]">
        <form className="rounded-2xl border border-border bg-surface p-5 sm:p-6" action={action} method="POST">
          <div className="grid gap-4">
            <label className="grid gap-2 text-sm font-medium text-fg">
              Name
              <input
                className="min-h-11 rounded-xl border border-border bg-bg px-3 text-base text-fg"
                name="name"
                type="text"
                autoComplete="name"
                required
              />
            </label>
            <label className="grid gap-2 text-sm font-medium text-fg">
              Email
              <input
                className="min-h-11 rounded-xl border border-border bg-bg px-3 text-base text-fg"
                name="email"
                type="email"
                autoComplete="email"
                required
              />
            </label>
            <label className="grid gap-2 text-sm font-medium text-fg">
              Message
              <textarea
                className="min-h-36 rounded-xl border border-border bg-bg px-3 py-3 text-base text-fg"
                name="message"
                required
              />
            </label>
            <label className="hidden" aria-hidden="true">
              Leave this empty
              <input name="_gotcha" tabIndex={-1} autoComplete="off" />
            </label>
          </div>
          <button
            type="submit"
            className="mt-5 inline-flex min-h-11 items-center justify-center rounded-full bg-primary px-5 text-sm font-semibold text-primary-fg transition-opacity duration-200 hover:opacity-90"
          >
            Send message
          </button>
          {ready ? null : (
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Form id placeholder: <code className="text-fg">YOUR_FORMSPREE_FORM_ID</code>. Replace it in{" "}
              <code className="text-fg">data/profile.ts</code> before this form can deliver mail.
            </p>
          )}
        </form>

        <aside className="rounded-2xl border border-border bg-surface p-5">
          <h2 className="text-sm font-semibold tracking-wide text-accent uppercase">Direct</h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <a className="font-medium text-fg underline-offset-4 hover:underline" href={`mailto:${profile.email}`}>
                {profile.email}
              </a>
            </li>
            <li>
              <a
                className="font-medium text-fg underline-offset-4 hover:underline"
                href={profile.github}
                rel="noreferrer"
                target="_blank"
              >
                github.com/{profile.githubHandle}
              </a>
            </li>
            <li className="text-muted">{profile.location}</li>
          </ul>
        </aside>
      </div>
    </main>
  );
}
