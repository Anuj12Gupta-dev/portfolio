import { awards, education } from "@/lib/content";
import { SectionHeading } from "@/components/editorial-ui";
import { Reveal } from "@/components/reveal";

export function EducationAndAwards() {
  return (
    <div className="snap-start grid grid-cols-1 gap-12 px-5.5 pt-8 md:grid-cols-2 md:gap-16 md:px-16">
      {/* 03 - Education */}
      <section id="education" aria-labelledby="education-heading" className="scroll-mt-20">
        <SectionHeading id="education-heading" label="03 - Education" />

        <div>
          {education.map((item, idx) => (
            <Reveal key={item.institution} delay={idx * 0.04}>
              <div className="group border-t border-line py-5.5 transition-colors duration-300 md:hover:bg-panel">
                <div className="grid grid-cols-[1fr_auto] items-baseline gap-3 font-mono text-[11px] text-dim">
                  <span>{item.institution.toUpperCase()}</span>
                  <span className="whitespace-nowrap">{item.period}</span>
                </div>
                <h3 className="mt-2.5 text-2xl font-medium tracking-tight md:text-[26px]">
                  {item.qualification}
                </h3>
                {item.honors ? (
                  <p className="mt-1.5 font-light text-dim">{item.honors}</p>
                ) : null}
                {item.tags?.length ? (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-line px-2.5 py-1 font-mono text-[10px] text-dim transition-colors duration-300 hover:border-accent hover:bg-accent/5 hover:text-accent"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                ) : null}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 04 - Awards & Honors */}
      <section id="awards" aria-labelledby="awards-heading" className="scroll-mt-20">
        <SectionHeading id="awards-heading" label="04 - Awards & honors" />

        <div>
          {awards.map((item, idx) => (
            <Reveal key={item.title} delay={idx * 0.04}>
              <div className="group grid grid-cols-[1fr_auto] items-baseline gap-4 border-t border-line py-4 transition-colors duration-300 md:hover:bg-panel">
                <div>
                  <h3 className="text-lg font-medium tracking-tight md:text-xl">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 text-[13.5px] font-light text-dim">
                    {item.subtitle}
                  </p>
                </div>
                <span className="font-mono text-[11px] text-dim">
                  {item.period}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
