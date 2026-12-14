import { skillCategories } from "@/lib/content";
import { SectionHeading } from "@/components/editorial-ui";
import { Reveal } from "@/components/reveal";

export function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="snap-start scroll-mt-20 px-5.5 md:px-16"
    >
      <SectionHeading id="skills-heading" label="05 - Skills" />

      <div className="grid grid-cols-1 gap-x-16 md:grid-cols-2">
        {skillCategories.map((group, idx) => (
          <Reveal key={group.category} delay={idx * 0.04}>
            <div className="grid grid-cols-1 items-start gap-3 border-t border-line py-4.5 sm:grid-cols-[140px_1fr] sm:gap-5">
              <h3 className="pt-1 font-mono text-[11px] font-normal tracking-[0.14em] text-accent uppercase">
                {group.category}
              </h3>
              <ul className="flex flex-wrap gap-2.5">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-line px-2.5 py-1 font-mono text-[10.5px] text-dim transition-colors duration-300 hover:border-accent hover:bg-accent/5 hover:text-accent"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
