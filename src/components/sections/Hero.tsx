"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Download, MapPin } from "lucide-react";
import { PORTFOLIO } from "@/data/portfolio";

const easeOut = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden pt-24 pb-10 sm:pt-28"
    >
      {/* Subtle architectural grid with radial fade */}
      <div
        className="pointer-events-none absolute inset-0 editorial-grid opacity-70 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_38%,black_15%,transparent_80%)]"
        aria-hidden="true"
      />

      {/* Restrained warm ambient horizon */}
      <div
        className="pointer-events-none absolute top-[-18%] right-[-10%] h-[520px] w-[520px] rounded-full bg-accent/[0.06] blur-[120px]"
        aria-hidden="true"
      />

      {/* Subtle vertical hairline frame markers */}
      <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-6 sm:px-8 lg:px-12">
        <div className="grid items-end gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Primary Identity Column */}
          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: easeOut }}
              className="mb-8 inline-flex flex-wrap items-center gap-3 rounded-full border border-border-subtle bg-surface/90 px-4 py-1.5 text-xs text-secondary"
            >
              <span className="inline-flex h-2 w-2 rounded-full bg-accent" />
              <span className="text-foreground/90">
                {PORTFOLIO.personal.title}
              </span>
              <span className="text-border-strong" aria-hidden="true">
                ·
              </span>
              <span>{PORTFOLIO.personal.currentCompany}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.08, ease: easeOut }}
              className="font-display text-[clamp(3.2rem,8.8vw,6.8rem)] leading-[0.94] font-medium tracking-[-0.045em] text-foreground"
            >
              VAISHNAVU P<span className="text-accent">.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.16, ease: easeOut }}
              className="mt-6 max-w-2xl text-base leading-relaxed text-secondary sm:text-lg lg:text-[1.15rem]"
            >
              {PORTFOLIO.personal.heroSummary}
            </motion.p>

            {/* Primary Actions */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.26, ease: easeOut }}
              className="mt-10 flex flex-wrap items-center gap-3.5"
            >
              <Link
                href="#projects"
                className="group inline-flex h-12 items-center gap-2 rounded-full bg-foreground px-6 text-sm font-medium text-background transition-all hover:bg-accent hover:text-background"
              >
                <span>View Projects</span>
                <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </Link>

              <a
                href="/api/resume"
                className="inline-flex h-12 items-center gap-2 rounded-full border border-border-strong bg-surface/60 px-6 text-sm font-medium text-foreground transition-colors hover:border-foreground/40 hover:bg-surface-elevated"
              >
                <Download className="h-4 w-4 text-accent" />
                <span>Download Resume</span>
              </a>

              <a
                href={PORTFOLIO.personal.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-1.5 rounded-full px-4 text-sm text-secondary transition-colors hover:text-foreground"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>

              {PORTFOLIO.personal.githubUrl ? (
                <a
                  href={PORTFOLIO.personal.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center gap-1.5 rounded-full px-4 text-sm text-secondary transition-colors hover:text-foreground"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              ) : null}
            </motion.div>
          </div>

          {/* Editorial Metadata Index Column */}
          <motion.aside
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.34, ease: easeOut }}
            aria-label="Profile snapshot"
            className="lg:col-span-4 lg:border-l lg:border-border-subtle lg:pl-10"
          >
            <dl className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-1 lg:gap-7">
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                  Experience
                </dt>
                <dd className="mt-1.5 font-display text-2xl font-medium tracking-tight text-foreground">
                  {PORTFOLIO.personal.experienceLabel}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                  Focus
                </dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-foreground/85">
                  Enterprise Frontend, Micro Frontends &amp; AI Engineering Path
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                  Location
                </dt>
                <dd className="mt-1.5 flex items-center gap-1.5 text-sm text-foreground/85">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-accent" />
                  <span>{PORTFOLIO.personal.location}</span>
                </dd>
                <dd className="mt-1 font-mono text-[11px] text-muted">
                  {PORTFOLIO.personal.coordinates}
                </dd>
              </div>
            </dl>
          </motion.aside>
        </div>
      </div>

      {/* Bottom baseline bar */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="relative mx-auto mt-16 flex w-full max-w-7xl items-center justify-between border-t border-border-subtle px-6 pt-5 sm:px-8 lg:px-12"
      >
        <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
          Selected Works &amp; Journey
        </span>
        <Link
          href="#about"
          className="group inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-secondary transition-colors hover:text-accent"
        >
          <span>Scroll</span>
          <span className="inline-block h-4 w-px bg-border-strong transition-all group-hover:h-6 group-hover:bg-accent" />
        </Link>
      </motion.div>
    </section>
  );
}
