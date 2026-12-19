"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { PORTFOLIO } from "@/data/portfolio";
import { cn } from "@/lib/utils";

interface NavbarProps {
  /** When used on subpages like /projects/[slug], prefix anchors with "/" */
  isHome?: boolean;
}

export function Navbar({ isHome = true }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 28);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isHome) return;
    const sectionIds = PORTFOLIO.nav.map((item) => item.href.replace("#", ""));
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-35% 0px -50% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isHome]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const resolveHref = (href: string) => (isHome ? href : `/${href}`);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-border-subtle bg-background/85 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      )}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 sm:px-8 lg:px-12"
      >
        <Link
          href={resolveHref("#home")}
          className="group flex items-center gap-3 text-foreground"
          aria-label="Vaishnavu P. — Back to top"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-sm border border-border-strong bg-surface font-mono text-[11px] font-medium tracking-wider text-foreground transition-colors group-hover:border-accent/60 group-hover:text-accent">
            {PORTFOLIO.personal.monogram}
          </span>
          <span className="font-display text-sm font-medium tracking-tight text-foreground">
            {PORTFOLIO.personal.name}
          </span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 md:flex">
          {PORTFOLIO.nav.map((item) => {
            const id = item.href.replace("#", "");
            const active = isHome ? activeId === id : id === "projects";
            return (
              <li key={item.href}>
                <Link
                  href={resolveHref(item.href)}
                  className={cn(
                    "relative rounded-full px-3.5 py-1.5 text-[13px] transition-colors",
                    active
                      ? "text-foreground"
                      : "text-secondary hover:text-foreground"
                  )}
                >
                  {active ? (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full border border-border-subtle bg-surface"
                    />
                  ) : null}
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href="/api/resume"
            className="rounded-full border border-border-strong px-4 py-1.5 text-[12px] font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
          >
            Resume
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation-drawer"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border-subtle bg-surface text-foreground md:hidden"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="border-b border-border-subtle bg-background/98 px-6 pt-4 pb-8 backdrop-blur-xl md:hidden"
          >
            <ul className="space-y-1">
              {PORTFOLIO.nav.map((item) => {
                const id = item.href.replace("#", "");
                const active = isHome ? activeId === id : id === "projects";
                return (
                  <li key={item.href}>
                    <Link
                      href={resolveHref(item.href)}
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        "flex items-center justify-between border-b border-border-subtle py-3.5 font-display text-lg transition-colors",
                        active ? "text-accent" : "text-foreground/90"
                      )}
                    >
                      <span>{item.label}</span>
                      {active ? (
                        <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                      ) : null}
                    </Link>
                  </li>
                );
              })}
            </ul>
            <div className="mt-6 flex flex-col gap-3">
              <a
                href="/api/resume"
                onClick={() => setMobileOpen(false)}
                className="flex h-11 items-center justify-center rounded-full border border-border-strong bg-surface text-sm font-medium text-foreground"
              >
                Download Resume
              </a>
              <a
                href={PORTFOLIO.personal.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-11 items-center justify-center rounded-full border border-border-subtle text-sm text-secondary"
              >
                LinkedIn Profile
              </a>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
