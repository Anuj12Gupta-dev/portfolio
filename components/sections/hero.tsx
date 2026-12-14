import { experience, profile } from "@/lib/content";
import { GridBackdrop, MagneticPill } from "@/components/editorial-ui";

export function Hero() {
  const currentOrg = experience[0];

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-line px-5.5 pt-8.5 pb-10 md:px-16 md:pt-16 md:pb-14"
    >
      <GridBackdrop />

      <div className="relative flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.13em] text-dim md:text-[11px] md:tracking-[0.14em]">
          <span
            aria-hidden="true"
            className="animate-blip h-1.5 w-1.5 rounded-full bg-accent"
          />
          {profile.status}
        </div>
        <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-dim md:text-[11px]">
          {profile.location}
        </div>
      </div>

      <div className="relative mt-5 md:mt-9">
        <h1
          id="hero-heading"
          className="m-0 text-[clamp(36px,9.2vw,124px)] leading-[0.9] font-medium tracking-[-0.048em]"
        >
          i&apos;m {profile.firstName}. i build{" "}
          <em className="font-normal italic text-accent">
            software
            <span aria-hidden="true" className="animate-cursor ml-0.5 not-italic">
              _
            </span>
          </em>
        </h1>
      </div>

      <div className="relative mt-6 grid gap-8 md:mt-12 md:grid-cols-[1fr_270px] md:items-end md:gap-16">
        <div className="space-y-4">
          <p className="max-w-[54ch] font-mono text-[14.5px] leading-[1.6] text-dim md:text-lg">
            {profile.blurb}
          </p>
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-dim">
            Previously{" "}
            <span className="text-foreground">Backend Software Engineer Intern</span> @{" "}
            <a
              href={currentOrg.orgUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="border-b border-accent text-foreground transition-colors hover:text-accent"
            >
              {currentOrg.org} ↗
            </a>
          </p>
        </div>

        <div className="flex flex-col gap-2.5">
          <MagneticPill href="#contact" variant="accent">
            <span>LET&apos;S CONNECT</span>
            <span
              aria-hidden="true"
              className="inline-block transition-transform duration-300 group-hover:translate-x-1"
            >
              →
            </span>
          </MagneticPill>

          <MagneticPill
            href={profile.resume}
            download={profile.resumeDownloadName}
            variant="subtle"
          >
            <span>DOWNLOAD RESUME</span>
            <span
              aria-hidden="true"
              className="inline-block transition-transform duration-300 group-hover:translate-y-0.5"
            >
              ↓
            </span>
          </MagneticPill>
        </div>
      </div>
    </section>
  );
}
