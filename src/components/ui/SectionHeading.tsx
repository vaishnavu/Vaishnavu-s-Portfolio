import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  className,
}: SectionHeadingProps) {
  return (
    <Reveal className={cn("max-w-3xl", className)}>
      <div className="mb-5 flex items-center gap-3">
        <span className="font-mono text-xs tracking-widest text-accent">
          {index}
        </span>
        <span className="h-px w-8 bg-border-strong" aria-hidden="true" />
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-secondary">
          {eyebrow}
        </span>
      </div>
      <h2 className="font-display text-3xl font-medium tracking-[-0.03em] text-foreground sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">
        {title}
      </h2>
      {description ? (
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-secondary sm:text-[1.0625rem]">
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}
