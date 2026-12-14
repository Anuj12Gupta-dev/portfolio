import { profile } from "@/lib/content";
import { GridBackdrop } from "@/components/editorial-ui";
import { Icon } from "@/components/icons";

const SOCIAL_ROWS = [
  {
    icon: "github" as const,
    label: profile.githubHandle,
    href: profile.github,
    suffix: "↗",
  },
  {
    icon: "linkedin" as const,
    label: profile.linkedinHandle,
    href: profile.linkedin,
    suffix: "↗",
  },
  {
    icon: "phone" as const,
    label: profile.phone,
    href: profile.phoneHref,
    suffix: "↗",
  },
] as const;

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="snap-start relative mt-20 scroll-mt-20 overflow-hidden border-t border-line px-5.5 pt-16 pb-16 md:mt-24 md:px-16 md:pt-21 md:pb-20"
    >
      <GridBackdrop />

      <div className="relative grid items-start gap-12 md:grid-cols-[1fr_380px] md:gap-20">
        <div>
          <div className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-dim">
            <span
              aria-hidden="true"
              className="animate-blip h-1.5 w-1.5 rounded-full bg-accent"
            />
            <span>07 — Get in touch</span>
          </div>

          <h2
            id="contact-heading"
            className="mt-6.5 max-w-[13ch] text-[40px] leading-[0.96] font-medium tracking-[-0.045em] md:text-[84px] md:leading-[0.92] md:tracking-[-0.05em]"
          >
            {profile.contactHeadline.pre}
            <em className="font-normal italic text-accent">
              {profile.contactHeadline.accent}
            </em>
            {profile.contactHeadline.post}
          </h2>

          <p className="mt-7 max-w-[46ch] text-lg font-light text-dim md:mt-8 md:text-xl">
            {profile.contactBlurb}
          </p>

          <a
            href={`mailto:${profile.email}`}
            className="mt-8 inline-block break-all border-b-2 border-accent text-[24px] font-medium tracking-tight text-foreground transition-colors hover:text-accent md:text-[40px]"
          >
            {profile.email}
          </a>
        </div>

        <div className="flex flex-col gap-2.5 md:pt-12">
          {/* Primary Resume Download */}
          <a
            href={profile.resume}
            download={profile.resumeDownloadName}
            className="flex items-center justify-between rounded-sm border border-accent bg-accent/5 px-5 py-4.5 font-mono text-xs uppercase tracking-[0.08em] text-accent transition-colors hover:bg-accent hover:text-accent-foreground"
          >
            <span className="flex items-center gap-2.5">
              <Icon name="download" className="h-4 w-4" />
              Download Resume (PDF)
            </span>
            <span aria-hidden="true">↓</span>
          </a>

          {/* View Resume in Browser */}
          <a
            href={profile.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between rounded-sm border border-line px-5 py-4.5 font-mono text-xs uppercase tracking-[0.08em] text-foreground transition-colors hover:border-accent hover:bg-accent/5 hover:text-accent"
          >
            <span className="flex items-center gap-2.5">
              <Icon name="layout" className="h-4 w-4" />
              View Resume
            </span>
            <span aria-hidden="true">↗</span>
          </a>

          {SOCIAL_ROWS.map((row) => (
            <a
              key={row.label}
              href={row.href}
              {...(row.href.startsWith("http")
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              className="flex items-center justify-between rounded-sm border border-line px-5 py-4.5 font-mono text-xs uppercase tracking-[0.08em] text-foreground transition-colors hover:border-accent hover:bg-accent/5 hover:text-accent"
            >
              <span className="flex items-center gap-2.5">
                <Icon name={row.icon} className="h-4 w-4" />
                {row.label}
              </span>
              <span aria-hidden="true">{row.suffix}</span>
            </a>
          ))}

          <div className="mt-3 rounded-sm border border-line px-5 py-4 font-mono text-[11px] leading-[1.7] text-dim">
            FOR RECRUITERS
            <br />
            <span className="text-foreground">{profile.recruiterNote.role}</span>
            <br />
            {profile.recruiterNote.focus}
          </div>
        </div>
      </div>
    </section>
  );
}
