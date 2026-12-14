"use client";

import { useState } from "react";
import { featuredProjects, moreProjects, profile } from "@/lib/content";
import { SectionHeading } from "@/components/editorial-ui";
import { Reveal } from "@/components/reveal";

export function Projects() {
  const [showMore, setShowMore] = useState(false);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="snap-start scroll-mt-20 px-5.5 md:px-16"
    >
      <SectionHeading
        id="projects-heading"
        label="02 - Projects"
        metaLabel={`github.com/${profile.githubHandle} ↗`}
        metaHref={profile.github}
      />

      {/* Highlighted resume projects (topmost) */}
      <div>
        {featuredProjects.map((project, idx) => (
          <Reveal key={project.title} delay={idx * 0.04}>
            <article className="group grid grid-cols-[28px_1fr] items-start gap-3 border-t border-line py-5 transition-colors md:grid-cols-[52px_minmax(0,1fr)_minmax(0,440px)_auto] md:gap-6 md:py-8 md:hover:bg-panel">
              <span className="pt-1 font-mono text-xs text-dim transition-colors group-hover:text-accent">
                {String(idx + 1).padStart(2, "0")}
              </span>

              <div>
                <a
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block transition-transform duration-300 group-hover:translate-x-2"
                >
                  <h3 className="text-2xl font-medium tracking-tight transition-colors group-hover:text-accent md:text-[38px] md:leading-[1.08]">
                    {project.title}
                  </h3>
                </a>
                {project.subtitle ? (
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.1em] text-dim">
                    {project.subtitle} · {project.year}
                  </p>
                ) : null}

                {/* Mobile summary + links */}
                <p className="mt-3 text-[13.5px] leading-[1.6] font-light text-dim md:hidden">
                  {project.summary}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-2.5">
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-accent px-3 py-1 font-mono text-[10.5px] uppercase tracking-[0.08em] text-accent transition-colors hover:bg-accent hover:text-accent-foreground"
                  >
                    Live ↗
                  </a>
                  {project.githubHref ? (
                    <a
                      href={project.githubHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1 font-mono text-[10.5px] uppercase tracking-[0.08em] text-foreground transition-colors hover:border-accent hover:text-accent"
                    >
                      GitHub ↗
                    </a>
                  ) : null}
                </div>
              </div>

              <div className="hidden md:flex md:flex-col md:gap-2.5">
                <span className="font-mono text-[11px] text-foreground">
                  {project.stack.join(" · ")}
                </span>
                {project.bullets?.length ? (
                  <ul className="space-y-1.5 text-[14px] leading-[1.55] font-light text-dim">
                    {project.bullets.map((bullet) => (
                      <li key={bullet} className="flex gap-2.5">
                        <span aria-hidden="true" className="shrink-0 text-accent">
                          -
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-[14.5px] leading-[1.6] font-light text-dim">
                    {project.summary}
                  </p>
                )}
              </div>

              <a
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${project.title} live project`}
                className="hidden justify-self-end pt-1 text-[22px] text-dim opacity-0 -translate-x-2 transition-all group-hover:translate-x-0 group-hover:text-accent group-hover:opacity-100 md:flex"
              >
                ↗
              </a>
            </article>
          </Reveal>
        ))}
      </div>

      {/* Show more projects disclosure */}
      <div className="border-t border-line py-5">
        <button
          type="button"
          onClick={() => setShowMore((prev) => !prev)}
          aria-expanded={showMore}
          aria-controls="more-projects-list"
          className="inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-line px-4 py-2 font-mono text-[11px] uppercase tracking-[0.1em] text-dim transition-colors hover:border-accent hover:bg-accent/5 hover:text-accent"
        >
          <span>
            {showMore
              ? "Hide additional projects"
              : `Show more projects (${moreProjects.length})`}
          </span>
          <span aria-hidden="true">{showMore ? "↑" : "↓"}</span>
        </button>

        {showMore ? (
          <div id="more-projects-list" className="mt-5">
            {moreProjects.map((project, idx) => (
              <a
                key={project.title}
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group grid grid-cols-[28px_1fr_auto] items-center gap-3 border-t border-line py-3.5 transition-colors md:grid-cols-[52px_240px_1fr_40px] md:gap-6 md:py-4.5 md:hover:bg-panel"
              >
                <span className="font-mono text-[11px] text-dim transition-colors group-hover:text-accent">
                  {String(featuredProjects.length + idx + 1).padStart(2, "0")}
                </span>
                <div>
                  <span className="block text-lg font-medium tracking-tight transition-transform duration-300 group-hover:translate-x-1.5 group-hover:text-accent md:text-xl">
                    {project.title}
                  </span>
                  <span className="font-mono text-[10.5px] text-dim">
                    {project.year}
                  </span>
                </div>
                <div className="hidden md:flex md:flex-col md:gap-0.5">
                  <span className="font-mono text-[10.5px] text-dim">
                    {project.stack.join(" · ")}
                  </span>
                  <span className="text-[13.5px] font-light text-dim">
                    {project.summary}
                  </span>
                </div>
                <span
                  aria-hidden="true"
                  className="justify-self-end font-mono text-sm text-dim transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                >
                  ↗
                </span>
              </a>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
