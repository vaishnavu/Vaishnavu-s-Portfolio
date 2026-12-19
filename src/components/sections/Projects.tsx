"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PORTFOLIO, type ProjectCategory } from "@/data/portfolio";
import { ProjectVisual } from "@/components/ui/ProjectVisual";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

const CATEGORIES: Array<"All" | ProjectCategory> = [
  "All",
  "Enterprise ERP",
  "Micro Frontend",
  "E-Commerce",
  "EdTech",
];

export function Projects() {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | ProjectCategory
  >("All");

  const filteredProjects =
    selectedCategory === "All"
      ? PORTFOLIO.projects
      : PORTFOLIO.projects.filter((p) => p.category === selectedCategory);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-t border-border-subtle py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div id="projects-heading">
            <SectionHeading
              index="04"
              eyebrow="Featured Projects"
              title="Selected applications spanning ERP, micro frontends, commerce, and learning."
              description="Visuals below are custom representative architectural previews—not production screenshots. Open any project for full engineering context."
            />
          </div>

          {/* Filter pills */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={cn(
                    "relative rounded-full px-4 py-1.5 text-xs font-medium transition-colors",
                    active
                      ? "text-background"
                      : "border border-border-subtle bg-surface text-secondary hover:text-foreground"
                  )}
                >
                  {active ? (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full bg-foreground"
                    />
                  ) : null}
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="mt-14 grid gap-7 md:grid-cols-2 lg:gap-8">
          {filteredProjects.map((project, index) => (
            <Reveal key={project.slug} delay={(index % 2) * 0.08}>
              <Link
                href={`/projects/${project.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border-subtle bg-surface/65 transition-all duration-300 hover:border-border-strong hover:bg-surface"
              >
                <ProjectVisual
                  variant={project.visualVariant}
                  className="aspect-[16/10] w-full border-0 border-b border-border-subtle"
                />

                <div className="flex flex-1 flex-col p-6 sm:p-8">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs text-accent">
                        {project.index}
                      </span>
                      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                        {project.category}
                      </span>
                    </div>
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border-subtle text-secondary transition-all duration-300 group-hover:border-accent/60 group-hover:bg-accent/10 group-hover:text-accent">
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-2xl font-medium tracking-tight text-foreground transition-colors group-hover:text-foreground">
                    {project.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-foreground/70">
                    {project.subtitle}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-secondary">
                    {project.summary}
                  </p>

                  <div className="mt-auto flex flex-wrap gap-2 pt-7">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-border-subtle bg-background/80 px-2.5 py-1 font-mono text-[11px] text-secondary"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
