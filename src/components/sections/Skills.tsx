import { PORTFOLIO } from "@/data/portfolio";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-t border-border-subtle py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div id="skills-heading">
          <SectionHeading
            index="02"
            eyebrow="Technical Expertise"
            title="Tools and architectures I rely on to ship production software."
            description="Organized by engineering layer—focused on real day-to-day capabilities rather than arbitrary proficiency scores."
          />
        </div>

        <div className="mt-16 divide-y divide-border-subtle border-y border-border-subtle">
          {PORTFOLIO.skills.map((category, idx) => (
            <Reveal
              key={category.id}
              delay={idx * 0.05}
              className="group grid gap-6 py-9 transition-colors hover:bg-surface/40 sm:py-10 lg:grid-cols-12 lg:items-start lg:gap-10 lg:px-4"
            >
              <div className="flex items-baseline gap-4 lg:col-span-4">
                <span className="font-mono text-xs text-accent">
                  {category.index}
                </span>
                <div>
                  <h3 className="font-display text-xl font-medium tracking-tight text-foreground">
                    {category.label}
                  </h3>
                  <p className="mt-2 max-w-sm text-sm leading-relaxed text-secondary">
                    {category.description}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2.5 lg:col-span-8 lg:justify-start lg:pt-1">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center rounded-full border border-border-subtle bg-surface px-4 py-2 text-[13px] font-medium text-foreground/90 transition-all duration-200 hover:border-accent/50 hover:bg-surface-elevated hover:text-foreground"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
