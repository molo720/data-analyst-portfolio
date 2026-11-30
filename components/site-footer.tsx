import { profile } from "@/data/profile";

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-5xl flex-col gap-3 px-5 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          {profile.name} · {profile.title} · {profile.location}
        </p>
        <p className="flex flex-wrap gap-x-4 gap-y-2">
          <a className="inline-flex min-h-11 items-center underline-offset-4 hover:text-fg hover:underline" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
          <a
            className="inline-flex min-h-11 items-center underline-offset-4 hover:text-fg hover:underline"
            href={profile.github}
            rel="noreferrer"
            target="_blank"
          >
            GitHub
          </a>
        </p>
      </div>
    </footer>
  );
}
