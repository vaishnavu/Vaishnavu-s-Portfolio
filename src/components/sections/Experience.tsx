"use client";

import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ChevronDown, Layers, MapPin } from "lucide-react";
import { PORTFOLIO } from "@/data/portfolio";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

export function Experience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [expandedId, setExpandedId] = useState<string>("mariapps");

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 65%"],
  });

  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-t border-border-subtle py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div id="experience-heading">
          <SectionHeading
            index="03"
            eyebrow="Professional Experience"
            title="Building enterprise software across maritime, SaaS, and digital platforms."
            description="A progression from backend apprenticeship to enterprise frontend architecture, clearly separating platform scope from personal responsibilities."
          />
        </div>

        <div ref={containerRef} className="relative mt-16 pl-7 sm:pl-12">
          {/* Static baseline track */}
          <div
            className="absolute top-2 bottom-2 left-[7px] w-px bg-border-subtle sm:left-[11px]"
            aria-hidden="true"
          />
          {/* Scroll-linked animated progress line */}
          <motion.div
            style={{ scaleY: lineScale, transformOrigin: "top" }}
            className="absolute top-2 bottom-2 left-[7px] w-px bg-accent/80 sm:left-[11px]"
            aria-hidden="true"
          />

          <div className="space-y-8 sm:space-y-10">
            {PORTFOLIO.experience.map((item, idx) => {
              const isOpen = expandedId === item.id;
              return (
                <Reveal key={item.id} delay={idx * 0.06} className="relative">
                  {/* Timeline node */}
                  <span
                    className={cn(
                      "absolute top-7 -left-7 flex h-4 w-4 items-center justify-center rounded-full border sm:-left-12 sm:h-6 sm:w-6",
                      item.isCurrent
                        ? "border-accent bg-background"
                        : isOpen
                          ? "border-accent/80 bg-surface"
                          : "border-border-strong bg-background"
                    )}
                    aria-hidden="true"
                  >
                    <span
                      className={cn(
                        "h-1.5 w-1.5 rounded-full sm:h-2 sm:w-2",
                        item.isCurrent
                          ? "bg-accent"
                          : isOpen
                            ? "bg-accent/70"
                            : "bg-muted"
                      )}
                    />
                  </span>

                  <article className="overflow-hidden rounded-2xl border border-border-subtle bg-surface/65 transition-colors hover:border-border-strong">
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedId((prev) => (prev === item.id ? "" : item.id))
                      }
                      aria-expanded={isOpen}
                      className="flex w-full flex-col gap-4 p-6 text-left sm:flex-row sm:items-start sm:justify-between sm:p-8"
                    >
                      <div className="space-y-2.5">
                        <div className="flex flex-wrap items-center gap-3">
                          <h3 className="font-display text-xl font-medium tracking-tight text-foreground sm:text-2xl">
                            {item.company}
                          </h3>
                          {item.isCurrent ? (
                            <span className="rounded-full border border-accent/35 bg-accent/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
                              Current
                            </span>
                          ) : null}
                        </div>

                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-secondary">
                          <span className="text-foreground/90">
                            {item.roles.map((r) => r.title).join("  ·  ")}
                          </span>
                          <span className="inline-flex items-center gap-1 text-xs text-muted">
                            <MapPin className="h-3.5 w-3.5" />
                            {item.location}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-4 sm:justify-end">
                        <span className="font-mono text-xs text-secondary">
                          {item.overallPeriod}
                        </span>
                        <span
                          className={cn(
                            "flex h-8 w-8 items-center justify-center rounded-full border border-border-subtle bg-background text-secondary transition-transform duration-300",
                            isOpen && "rotate-180 border-accent/40 text-accent"
                          )}
                          aria-hidden="true"
                        >
                          <ChevronDown className="h-4 w-4" />
                        </span>
                      </div>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen ? (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{
                            duration: 0.32,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="overflow-hidden"
                        >
                          <div className="border-t border-border-subtle px-6 pt-6 pb-8 sm:px-8">
                            {/* Multi-role progression timeline inside company */}
                            {item.roles.length > 1 ? (
                              <div className="mb-7 grid gap-3 sm:grid-cols-2">
                                {item.roles.map((role) => (
                                  <div
                                    key={role.title}
                                    className="rounded-lg border border-border-subtle bg-background/70 px-4 py-3"
                                  >
                                    <p className="text-sm font-medium text-foreground">
                                      {role.title}
                                    </p>
                                    <p className="mt-1 font-mono text-[11px] text-muted">
                                      {role.period}
                                    </p>
                                  </div>
                                ))}
                              </div>
                            ) : null}

                            {/* Distinct Platform Overview (for PAL NG) */}
                            {item.projectName && item.platformOverview ? (
                              <div className="mb-7 rounded-xl border border-border-subtle bg-background/80 p-5 sm:p-6">
                                <div className="mb-3 flex items-center gap-2 text-xs font-mono uppercase tracking-[0.16em] text-accent">
                                  <Layers className="h-3.5 w-3.5" />
                                  <span>Platform Context — {item.projectName}</span>
                                </div>
                                <p className="mb-3 text-xs text-muted">
                                  Product-level capabilities of the platform (distinct from my individual module scope below).
                                </p>
                                <ul className="space-y-2 text-sm text-secondary">
                                  {item.platformOverview.map((point) => (
                                    <li
                                      key={point}
                                      className="flex items-start gap-2.5"
                                    >
                                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-muted" />
                                      <span>{point}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            ) : null}

                            {/* Personal Responsibilities */}
                            <div>
                              <h4 className="mb-4 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                                My Focus &amp; Responsibilities
                              </h4>
                              <ul className="grid gap-3 text-sm leading-relaxed text-foreground/85 sm:grid-cols-2">
                                {item.responsibilities.map((resp) => (
                                  <li
                                    key={resp}
                                    className="flex items-start gap-3"
                                  >
                                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent/80" />
                                    <span>{resp}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            {/* Technology / focus tags */}
                            <div className="mt-7 flex flex-wrap gap-2 border-t border-border-subtle pt-5">
                              {item.technologies.map((tech) => (
                                <span
                                  key={tech}
                                  className="rounded-md border border-border-subtle bg-background px-2.5 py-1 font-mono text-[11px] text-secondary"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
