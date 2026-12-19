import { PORTFOLIO } from "@/data/portfolio";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-t border-border-subtle py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div id="about-heading">
          <SectionHeading
            index="01"
            eyebrow="About Me"
            title={PORTFOLIO.about.lead}
          />
        </div>

        <div className="mt-16 grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial pull-quote */}
          <Reveal className="lg:col-span-5">
            <blockquote className="border-l-2 border-accent pl-6">
              <p className="font-display text-2xl leading-[1.3] font-normal tracking-[-0.02em] text-foreground/95 sm:text-[1.75rem]">
                &ldquo;{PORTFOLIO.personal.identityStatement}&rdquo;
              </p>
              <footer className="mt-5 font-mono text-xs uppercase tracking-[0.16em] text-muted">
                {PORTFOLIO.personal.name} · {PORTFOLIO.personal.location}
              </footer>
            </blockquote>
          </Reveal>

          {/* Narrative copy */}
          <div className="space-y-6 lg:col-span-7">
            {PORTFOLIO.about.paragraphs.map((paragraph, index) => (
              <Reveal key={index} delay={index * 0.08}>
                <p className="text-[1.03125rem] leading-[1.78] text-secondary">
                  {paragraph}
                </p>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Philosophy pillars */}
        <div className="mt-20 grid gap-px border border-border-subtle bg-border-subtle md:grid-cols-3">
          {PORTFOLIO.about.principles.map((pillar, index) => (
            <Reveal
              key={pillar.index}
              delay={index * 0.08}
              className="bg-background p-8 transition-colors hover:bg-surface sm:p-9"
            >
              <span className="font-mono text-xs tracking-widest text-accent">
                {pillar.index}
              </span>
              <h3 className="mt-5 font-display text-xl font-medium tracking-tight text-foreground">
                {pillar.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-secondary">
                {pillar.description}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
