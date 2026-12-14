import Image from "next/image";
import { experience } from "@/lib/content";
import { SectionHeading } from "@/components/editorial-ui";
import { Reveal } from "@/components/reveal";
import { CursorMascot } from "@/components/cursor-mascot";

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="snap-start scroll-mt-20 px-5.5 md:px-16"
    >
      <div className="relative">
        <SectionHeading id="experience-heading" label="01 - Experience" />
        <div className="absolute right-2 bottom-[-1px] z-10 origin-bottom-right scale-85 sm:right-4 sm:scale-100">
          <CursorMascot />
        </div>
      </div>

      <div>
        {experience.map((item, idx) => (
          <Reveal key={item.org} delay={idx * 0.04}>
            <div className="group grid grid-cols-1 gap-3 border-t border-line py-5 transition-colors md:grid-cols-[180px_1fr_260px] md:gap-8 md:py-7 md:hover:bg-panel">
              <div className="font-mono text-[11px] leading-relaxed text-dim">
                {item.period}
                {item.current ? (
                  <>
                    <br />
                    <span className="text-accent">CURRENT</span>
                  </>
                ) : null}
              </div>

              <div>
                <div className="flex items-center gap-3.5">
                  <a
                    href={item.orgUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${item.org} website`}
                    className="shrink-0"
                  >
                    <Image
                      src={item.logo}
                      alt={`${item.org} logo`}
                      width={48}
                      height={48}
                      className="h-12 w-12 rounded-sm border border-line bg-panel object-contain p-1.5 grayscale transition-all duration-300 group-hover:border-accent group-hover:grayscale-0"
                    />
                  </a>
                  <div>
                    <h3 className="text-xl font-medium tracking-tight md:text-[25px]">
                      {item.title}
                    </h3>
                    <div className="mt-0.5 flex items-center gap-2 font-light">
                      <a
                        href={item.orgUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-foreground underline decoration-line underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                      >
                        {item.org}
                        <span aria-hidden="true" className="font-mono text-xs text-accent">
                          ↗
                        </span>
                      </a>
                      <span className="font-mono text-[10px] text-dim">
                        playto.so
                      </span>
                    </div>
                  </div>
                </div>

                <ul className="mt-4 space-y-2.5 text-[14.5px] leading-[1.6] font-light text-dim md:text-[15px]">
                  {item.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-4">
                      <span aria-hidden="true" className="shrink-0 text-accent">
                        -
                      </span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-2 flex flex-wrap content-start items-start gap-1.5 md:mt-0 md:justify-end">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-line px-2.5 py-1 font-mono text-[10px] text-dim transition-colors duration-300 hover:border-accent hover:bg-accent/5 hover:text-accent"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
