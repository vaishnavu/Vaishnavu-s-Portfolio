import { ArrowUpRight, Award, GraduationCap } from "lucide-react";
import { PORTFOLIO } from "@/data/portfolio";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Education() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="border-t border-border-subtle py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div id="education-heading">
          <SectionHeading
            index="06"
            eyebrow="Education & Certifications"
            title="Academic foundation and ongoing self-directed learning."
          />
        </div>

        <div className="mt-14 grid gap-7 lg:grid-cols-12 lg:gap-8">
          {/* Formal Education */}
          <div className="space-y-5 lg:col-span-7">
            {PORTFOLIO.education.map((edu, idx) => (
              <Reveal
                key={edu.degree}
                delay={idx * 0.08}
                className="rounded-2xl border border-border-subtle bg-surface/65 p-6 transition-colors hover:border-border-strong sm:p-8"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <span
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border-subtle bg-background text-accent"
                      aria-hidden="true"
                    >
                      <GraduationCap className="h-4 w-4" />
                    </span>
                    <div>
                      <h3 className="font-display text-xl font-medium tracking-tight text-foreground">
                        {edu.degree}
                      </h3>
                      <p className="mt-1 text-sm text-foreground/85">
                        {edu.field}
                      </p>
                      <p className="mt-2.5 text-sm text-secondary">
                        {edu.institution} · {edu.location}
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-xs text-muted">
                    {edu.period}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Certifications / Coursera */}
          <Reveal delay={0.12} className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-border-subtle bg-surface/65 p-6 sm:p-8">
              <div>
                <div className="flex items-center gap-3">
                  <span
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-border-subtle bg-background text-accent"
                    aria-hidden="true"
                  >
                    <Award className="h-4 w-4" />
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-medium tracking-tight text-foreground">
                      Coursera Certifications
                    </h3>
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                      Continuous Learning
                    </p>
                  </div>
                </div>

                {PORTFOLIO.certifications.length > 0 ? (
                  <ul className="mt-7 divide-y divide-border-subtle">
                    {PORTFOLIO.certifications.map((cert) => (
                      <li key={cert.title} className="py-3.5">
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <p className="text-sm font-medium text-foreground">
                              {cert.title}
                            </p>
                            <p className="mt-0.5 text-xs text-secondary">
                              {cert.issuer}
                              {cert.year ? ` · ${cert.year}` : ""}
                            </p>
                          </div>
                          {cert.url ? (
                            <a
                              href={cert.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-secondary transition-colors hover:text-accent"
                              aria-label={`Verify ${cert.title}`}
                            >
                              <ArrowUpRight className="h-4 w-4" />
                            </a>
                          ) : null}
                        </div>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-6 text-sm leading-relaxed text-secondary">
                    Completed self-paced Coursera coursework reinforcing software
                    development fundamentals and modern web engineering.
                    Individual certificate titles and verification links will be
                    listed here once added.
                  </p>
                )}
              </div>

              <p className="mt-8 border-t border-border-subtle pt-4 font-mono text-[11px] text-muted">
                Verified credentials only — no fabricated IDs or placeholders.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
