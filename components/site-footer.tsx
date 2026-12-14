import { experience, profile } from "@/lib/content";

export function SiteFooter() {
  const company = experience[0];
  return (
    <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-line px-5.5 py-5.5 font-mono text-[11px] text-dim md:px-16">
      <span>© 2026 {profile.name}</span>
      <div className="flex flex-wrap items-center gap-5">
        <a
          href={company.orgUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="transition-colors hover:text-accent"
        >
          {company.org} ↗
        </a>
        <a
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
          className="transition-colors hover:text-accent"
        >
          GitHub ↗
        </a>
        <a
          href={profile.resume}
          download={profile.resumeDownloadName}
          className="transition-colors hover:text-accent"
        >
          Resume ↓
        </a>
      </div>
    </footer>
  );
}
