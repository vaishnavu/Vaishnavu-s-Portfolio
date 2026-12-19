import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PORTFOLIO } from "@/data/portfolio";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border-subtle bg-background">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-12 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-12">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-3">
            <span className="font-display text-sm font-medium text-foreground">
              {PORTFOLIO.personal.name}
            </span>
            <span className="text-border-strong">/</span>
            <span className="font-mono text-xs text-secondary">
              {PORTFOLIO.personal.location}
            </span>
          </div>
          <p className="text-xs text-muted">
            Designed &amp; engineered with Next.js, TypeScript, Tailwind CSS, and Framer Motion.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs text-secondary">
          <Link href="/#projects" className="transition-colors hover:text-foreground">
            Projects
          </Link>
          <Link href="/#learning" className="transition-colors hover:text-foreground">
            AI &amp; FDE
          </Link>
          <a
            href="/api/resume"
            className="transition-colors hover:text-foreground"
          >
            Resume
          </a>
          <a
            href={PORTFOLIO.personal.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 transition-colors hover:text-accent"
          >
            LinkedIn
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          {PORTFOLIO.personal.githubUrl ? (
            <a
              href={PORTFOLIO.personal.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 transition-colors hover:text-accent"
            >
              GitHub
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          ) : null}
          <span className="font-mono text-muted">© {year}</span>
        </div>
      </div>
    </footer>
  );
}
