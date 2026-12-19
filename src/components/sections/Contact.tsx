"use client";

import { useState, type FormEvent } from "react";
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Download,
  Loader2,
  Send,
} from "lucide-react";
import { PORTFOLIO } from "@/data/portfolio";
import { contactSchema } from "@/lib/validation";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

type FormStatus = "idle" | "submitting" | "success" | "error";

interface FieldErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [status, setStatus] = useState<FormStatus>("idle");
  const [feedback, setFeedback] = useState<string>("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFeedback("");
    setFieldErrors({});

    const parsed = contactSchema.safeParse({
      name,
      email,
      subject,
      message,
      website,
    });

    if (!parsed.success) {
      const nextErrors: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof FieldErrors;
        if (key && !nextErrors[key]) {
          nextErrors[key] = issue.message;
        }
      }
      setFieldErrors(nextErrors);
      setStatus("error");
      setFeedback("Please review the highlighted fields before submitting.");
      return;
    }

    setStatus("submitting");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      const payload = (await response.json()) as {
        ok?: boolean;
        message?: string;
        fieldErrors?: FieldErrors;
      };

      if (!response.ok || !payload.ok) {
        if (payload.fieldErrors) {
          setFieldErrors(payload.fieldErrors);
        }
        setStatus("error");
        setFeedback(
          payload.message ||
            "Could not send your message right now. Please try again or reach out via LinkedIn."
        );
        return;
      }

      setStatus("success");
      setFeedback(
        payload.message ||
          "Message sent successfully. Thank you for reaching out."
      );
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
      setWebsite("");
    } catch {
      setStatus("error");
      setFeedback(
        "A network error occurred. Please check your connection and try again."
      );
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-border-subtle py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left column — CTA & verified links */}
          <div className="lg:col-span-5">
            <div id="contact-heading">
              <SectionHeading
                index="08"
                eyebrow="Contact"
                title="Let's build something thoughtful."
                description="Open to meaningful conversations around frontend architecture, enterprise web products, AI engineering, and Forward Deployed Engineering."
              />
            </div>

            <Reveal delay={0.1} className="mt-10 space-y-3">
              <a
                href={PORTFOLIO.personal.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-xl border border-border-subtle bg-surface/65 px-5 py-4 transition-colors hover:border-accent/50 hover:bg-surface"
              >
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                    LinkedIn
                  </p>
                  <p className="mt-1 text-sm font-medium text-foreground">
                    linkedin.com/in/vaishnavup
                  </p>
                </div>
                <ArrowUpRight className="h-4 w-4 text-secondary transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
              </a>

              {PORTFOLIO.personal.publicEmail ? (
                <a
                  href={`mailto:${PORTFOLIO.personal.publicEmail}`}
                  className="group flex items-center justify-between rounded-xl border border-border-subtle bg-surface/65 px-5 py-4 transition-colors hover:border-accent/50 hover:bg-surface"
                >
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                      Email
                    </p>
                    <p className="mt-1 text-sm font-medium text-foreground">
                      {PORTFOLIO.personal.publicEmail}
                    </p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-secondary transition-colors group-hover:text-accent" />
                </a>
              ) : null}

              {PORTFOLIO.personal.githubUrl ? (
                <a
                  href={PORTFOLIO.personal.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-xl border border-border-subtle bg-surface/65 px-5 py-4 transition-colors hover:border-accent/50 hover:bg-surface"
                >
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                      GitHub
                    </p>
                    <p className="mt-1 text-sm font-medium text-foreground">
                      View repositories
                    </p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-secondary transition-colors group-hover:text-accent" />
                </a>
              ) : null}

              <a
                href="/api/resume"
                className="group flex items-center justify-between rounded-xl border border-border-subtle bg-surface/65 px-5 py-4 transition-colors hover:border-accent/50 hover:bg-surface"
              >
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                    Curriculum Vitae
                  </p>
                  <p className="mt-1 text-sm font-medium text-foreground">
                    Download Resume (PDF)
                  </p>
                </div>
                <Download className="h-4 w-4 text-accent transition-transform group-hover:translate-y-0.5" />
              </a>
            </Reveal>

            <Reveal delay={0.14} className="mt-8">
              <p className="font-mono text-[11px] text-muted">
                Based in {PORTFOLIO.personal.location} · IST (UTC+5:30)
              </p>
            </Reveal>
          </div>

          {/* Right column — Validated Contact Form */}
          <Reveal delay={0.12} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              aria-label="Send a message"
              className="rounded-2xl border border-border-subtle bg-surface/65 p-6 sm:p-8 lg:p-10"
            >
              {/* Hidden honeypot */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block font-mono text-[11px] uppercase tracking-[0.14em] text-secondary"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    aria-invalid={Boolean(fieldErrors.name)}
                    aria-describedby={fieldErrors.name ? "err-name" : undefined}
                    className={cn(
                      "h-12 w-full rounded-lg border bg-background px-4 text-sm text-foreground placeholder:text-muted/80 transition-colors focus:border-accent focus:outline-none",
                      fieldErrors.name
                        ? "border-red-500/60"
                        : "border-border-subtle hover:border-border-strong"
                    )}
                  />
                  {fieldErrors.name ? (
                    <p id="err-name" className="mt-1.5 text-xs text-red-400">
                      {fieldErrors.name}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block font-mono text-[11px] uppercase tracking-[0.14em] text-secondary"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(fieldErrors.email)}
                    aria-describedby={fieldErrors.email ? "err-email" : undefined}
                    className={cn(
                      "h-12 w-full rounded-lg border bg-background px-4 text-sm text-foreground placeholder:text-muted/80 transition-colors focus:border-accent focus:outline-none",
                      fieldErrors.email
                        ? "border-red-500/60"
                        : "border-border-subtle hover:border-border-strong"
                    )}
                  />
                  {fieldErrors.email ? (
                    <p id="err-email" className="mt-1.5 text-xs text-red-400">
                      {fieldErrors.email}
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block font-mono text-[11px] uppercase tracking-[0.14em] text-secondary"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="What would you like to discuss?"
                  aria-invalid={Boolean(fieldErrors.subject)}
                  aria-describedby={fieldErrors.subject ? "err-subject" : undefined}
                  className={cn(
                    "h-12 w-full rounded-lg border bg-background px-4 text-sm text-foreground placeholder:text-muted/80 transition-colors focus:border-accent focus:outline-none",
                    fieldErrors.subject
                      ? "border-red-500/60"
                      : "border-border-subtle hover:border-border-strong"
                  )}
                />
                {fieldErrors.subject ? (
                  <p id="err-subject" className="mt-1.5 text-xs text-red-400">
                    {fieldErrors.subject}
                  </p>
                ) : null}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="mb-2 block font-mono text-[11px] uppercase tracking-[0.14em] text-secondary"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about the project, role, or idea..."
                  aria-invalid={Boolean(fieldErrors.message)}
                  aria-describedby={fieldErrors.message ? "err-message" : undefined}
                  className={cn(
                    "w-full resize-y rounded-lg border bg-background px-4 py-3 text-sm leading-relaxed text-foreground placeholder:text-muted/80 transition-colors focus:border-accent focus:outline-none",
                    fieldErrors.message
                      ? "border-red-500/60"
                      : "border-border-subtle hover:border-border-strong"
                  )}
                />
                {fieldErrors.message ? (
                  <p id="err-message" className="mt-1.5 text-xs text-red-400">
                    {fieldErrors.message}
                  </p>
                ) : null}
              </div>

              {feedback ? (
                <div
                  role="status"
                  aria-live="polite"
                  className={cn(
                    "mt-5 flex items-start gap-2.5 rounded-lg border px-4 py-3 text-xs leading-relaxed",
                    status === "success"
                      ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                      : "border-accent/40 bg-accent/10 text-foreground/90"
                  )}
                >
                  {status === "success" ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  )}
                  <span>{feedback}</span>
                </div>
              ) : null}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs text-muted">
                  Validated server-side via <code className="font-mono">POST /api/contact</code>.
                </p>
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="inline-flex h-12 items-center gap-2 rounded-full bg-foreground px-7 text-sm font-medium text-background transition-all hover:bg-accent disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {status === "submitting" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send className="h-4 w-4" />
                    </>
                  )}
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
