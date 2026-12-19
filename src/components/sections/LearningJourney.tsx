"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Compass, Sparkles } from "lucide-react";
import { PORTFOLIO, type LearningStatus } from "@/data/portfolio";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

const STATUS_STYLES: Record<LearningStatus, string> = {
  "Building Projects":
    "border-accent/45 bg-accent/12 text-accent",
  "Currently Learning":
    "border-foreground/25 bg-foreground/[0.06] text-foreground/90",
  Exploring:
    "border-border-strong bg-background/80 text-secondary",
  "Future Goals":
    "border-border-subtle bg-transparent text-muted",
};

const STATUS_DOTS: Record<LearningStatus, string> = {
  "Building Projects": "bg-accent",
  "Currently Learning": "bg-foreground/80",
  Exploring: "bg-secondary",
  "Future Goals": "bg-muted",
};

export function LearningJourney() {
  const [statusFilter, setStatusFilter] = useState<"All" | LearningStatus>("All");

  return (
    <section
      id="learning"
      aria-labelledby="learning-heading"
      className="relative overflow-hidden border-t border-border-subtle py-24 sm:py-32"
    >
      {/* Subtle architectural accent wash */}
      <div
        className="pointer-events-none absolute bottom-0 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-accent/[0.045] blur-[130px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div id="learning-heading">
          <SectionHeading
            index="05"
            eyebrow="Future Direction"
            title={PORTFOLIO.learning.heading}
            description={PORTFOLIO.learning.intro}
          />
        </div>

        {/* Status Legend / Interactive Filter */}
        <Reveal delay={0.08} className="mt-12 flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => setStatusFilter("All")}
            className={cn(
              "relative rounded-full px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors",
              statusFilter === "All"
                ? "text-background"
                : "border border-border-subtle bg-surface text-secondary hover:text-foreground"
            )}
          >
            {statusFilter === "All" ? (
              <motion.span
                layoutId="learning-status-pill"
                transition={{ type: "spring", stiffness: 380, damping: 32 }}
                className="absolute inset-0 -z-10 rounded-full bg-foreground"
              />
            ) : null}
            All Topics
          </button>

          {PORTFOLIO.learning.statuses.map((status) => {
            const active = statusFilter === status;
            return (
              <button
                key={status}
                type="button"
                onClick={() => setStatusFilter(status)}
                className={cn(
                  "relative inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-mono text-[11px] tracking-[0.06em] transition-colors",
                  active
                    ? "text-background"
                    : "border border-border-subtle bg-surface text-secondary hover:text-foreground"
                )}
              >
                {active ? (
                  <motion.span
                    layoutId="learning-status-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full bg-foreground"
                  />
                ) : (
                  <span
                    className={cn("h-1.5 w-1.5 rounded-full", STATUS_DOTS[status])}
                    aria-hidden="true"
                  />
                )}
                {status}
              </button>
            );
          })}
        </Reveal>

        {/* Two Learning Tracks */}
        <div className="mt-10 grid gap-7 lg:grid-cols-2 lg:gap-8">
          {PORTFOLIO.learning.tracks.map((track, idx) => {
            const visibleTopics =
              statusFilter === "All"
                ? track.topics
                : track.topics.filter((topic) => topic.status === statusFilter);

            return (
              <Reveal
                key={track.id}
                delay={idx * 0.1}
                className="flex flex-col rounded-2xl border border-border-subtle bg-surface/65 p-6 sm:p-8"
              >
                <div className="flex items-start justify-between gap-4 border-b border-border-subtle pb-6">
                  <div>
                    <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                      {track.index}
                    </span>
                    <h3 className="mt-2 font-display text-2xl font-medium tracking-tight text-foreground">
                      {track.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-secondary">
                      {track.subtitle}
                    </p>
                  </div>
                  <span
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border-subtle bg-background text-accent"
                    aria-hidden="true"
                  >
                    {track.id === "ai-engineering" ? (
                      <Sparkles className="h-4 w-4" />
                    ) : (
                      <Compass className="h-4 w-4" />
                    )}
                  </span>
                </div>

                {visibleTopics.length === 0 ? (
                  <p className="py-10 text-sm text-muted">
                    No topics in this track currently marked &ldquo;{statusFilter}&rdquo;.
                  </p>
                ) : (
                  <ul className="mt-2 divide-y divide-border-subtle">
                    {visibleTopics.map((topic) => (
                      <li
                        key={topic.title}
                        className="flex flex-col gap-2 py-4 sm:flex-row sm:items-start sm:justify-between sm:gap-4"
                      >
                        <div>
                          <p className="text-sm font-medium text-foreground/95">
                            {topic.title}
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-secondary">
                            {topic.note}
                          </p>
                        </div>
                        <span
                          className={cn(
                            "inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10px] tracking-wide",
                            STATUS_STYLES[topic.status]
                          )}
                        >
                          <span
                            className={cn(
                              "h-1.5 w-1.5 rounded-full",
                              STATUS_DOTS[topic.status]
                            )}
                            aria-hidden="true"
                          />
                          {topic.status}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </Reveal>
            );
          })}
        </div>

        {/* Honest framing note */}
        <Reveal delay={0.14} className="mt-8">
          <p className="font-mono text-xs text-muted">
            Note: {PORTFOLIO.learning.disclaimer}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
