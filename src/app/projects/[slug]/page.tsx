import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Layers } from "lucide-react";
import { PORTFOLIO } from "@/data/portfolio";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ProjectVisual } from "@/components/ui/ProjectVisual";
import { Reveal } from "@/components/ui/Reveal";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PORTFOLIO.projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = PORTFOLIO.projects.find((p) => p.slug === slug);

  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      title: `${project.title} — ${PORTFOLIO.personal.name}`,
      description: project.summary,
      type: "article",
    },
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const currentIndex = PORTFOLIO.projects.findIndex((p) => p.slug === slug);

  if (currentIndex === -1) {
    notFound();
  }

  const project = PORTFOLIO.projects[currentIndex];
  const prevProject =
    PORTFOLIO.projects[
      (currentIndex - 1 + PORTFOLIO.projects.length) % PORTFOLIO.projects.length
    ];
  const nextProject =
    PORTFOLIO.projects[(currentIndex + 1) % PORTFOLIO.projects.length];

  return (
    <>
      <Navbar isHome={false} />
      <main id="main-content" className="pt-28 pb-24 sm:pt-32">
        <div className="mx-auto max-w-5xl px-6 sm:px-8 lg:px-12">
          {/* Back link */}
          <Link
            href="/#projects"
            className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-secondary transition-colors hover:text-accent"
          >
            <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
            <span>Back to Projects</span>
          </Link>

          {/* Header */}
          <header className="mt-10 border-b border-border-subtle pb-10">
            <div className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-[0.16em]">
              <span className="text-accent">Project {project.index}</span>
              <span className="text-border-strong">/</span>
              <span className="text-secondary">{project.category}</span>
            </div>

            <h1 className="mt-4 font-display text-4xl font-medium tracking-[-0.035em] text-foreground sm:text-5xl lg:text-6xl">
              {project.title}
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-secondary">
              {project.subtitle}
            </p>

            <div className="mt-7 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-border-subtle bg-surface px-3.5 py-1.5 font-mono text-[11px] text-foreground/90"
                >
                  {tech}
                </span>
              ))}
            </div>

            {(project.liveUrl || project.repoUrl) ? (
              <div className="mt-7 flex flex-wrap gap-3">
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center gap-1.5 rounded-full bg-foreground px-5 text-xs font-medium text-background transition-colors hover:bg-accent"
                  >
                    <span>Visit Project</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ) : null}
                {project.repoUrl ? (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center gap-1.5 rounded-full border border-border-strong px-5 text-xs font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
                  >
                    <span>Source Code</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ) : null}
              </div>
            ) : null}
          </header>

          {/* Representative Visual Plate */}
          <Reveal className="mt-12">
            <ProjectVisual
              variant={project.visualVariant}
              className="aspect-[16/9] w-full rounded-2xl"
            />
            <p className="mt-3 font-mono text-[11px] text-muted">
              Note: Visual diagram above is an illustrative architectural representation and not a production screenshot. Public live links are omitted where private or unavailable.
            </p>
          </Reveal>

          {/* Narrative Overview */}
          <Reveal delay={0.06} className="mt-14 grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
                Overview
              </h2>
            </div>
            <div className="lg:col-span-8">
              <p className="text-base leading-[1.8] text-foreground/85 sm:text-[1.0625rem]">
                {project.overview}
              </p>
            </div>
          </Reveal>

          {/* Architecture & Engineering Focus */}
          <div className="mt-14 grid gap-6 border-t border-border-subtle pt-14 md:grid-cols-2">
            <Reveal className="rounded-2xl border border-border-subtle bg-surface/65 p-7 sm:p-8">
              <div className="mb-5 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-accent">
                <Layers className="h-3.5 w-3.5" />
                <span>Architecture Highlights</span>
              </div>
              <ul className="space-y-3.5 text-sm leading-relaxed text-secondary">
                {project.architectureHighlights.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent/80" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal
              delay={0.08}
              className="rounded-2xl border border-border-subtle bg-surface/65 p-7 sm:p-8"
            >
              <div className="mb-5 font-mono text-xs uppercase tracking-[0.16em] text-accent">
                Engineering Focus
              </div>
              <ul className="space-y-3.5 text-sm leading-relaxed text-secondary">
                {project.engineeringFocus.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-foreground/70" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          {/* Prev / Next Navigation */}
          <nav
            aria-label="Project navigation"
            className="mt-16 grid gap-4 border-t border-border-subtle pt-10 sm:grid-cols-2"
          >
            <Link
              href={`/projects/${prevProject.slug}`}
              className="group flex flex-col gap-1.5 rounded-xl border border-border-subtle bg-surface/50 p-5 transition-colors hover:border-border-strong hover:bg-surface"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                <ArrowLeft className="h-3 w-3 transition-transform group-hover:-translate-x-0.5" />
                Previous Project
              </span>
              <span className="font-display text-lg font-medium text-foreground group-hover:text-accent">
                {prevProject.title}
              </span>
            </Link>

            <Link
              href={`/projects/${nextProject.slug}`}
              className="group flex flex-col items-end gap-1.5 rounded-xl border border-border-subtle bg-surface/50 p-5 text-right transition-colors hover:border-border-strong hover:bg-surface"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                Next Project
                <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
              </span>
              <span className="font-display text-lg font-medium text-foreground group-hover:text-accent">
                {nextProject.title}
              </span>
            </Link>
          </nav>
        </div>
      </main>
      <Footer />
    </>
  );
}
