import type { ProjectItem } from "@/data/portfolio";
import { cn } from "@/lib/utils";

interface ProjectVisualProps {
  variant: ProjectItem["visualVariant"];
  className?: string;
  showCaption?: boolean;
}

/**
 * Tasteful, abstract architectural preview plates unique to each project.
 * Deliberately minimal and non-literal so they never imply production screenshots.
 */
export function ProjectVisual({
  variant,
  className,
  showCaption = true,
}: ProjectVisualProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden border border-border-subtle bg-[#101010]",
        className
      )}
    >
      {/* Subtle blueprint grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(245,245,245,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(245,245,245,0.035) 1px, transparent 1px)",
          backgroundSize: "36px 36px",
        }}
        aria-hidden="true"
      />

      {/* Ambient muted corner glow */}
      <div
        className="pointer-events-none absolute -top-16 -right-16 h-48 w-48 rounded-full bg-accent/[0.06] blur-3xl transition-opacity duration-500 group-hover:bg-accent/[0.11]"
        aria-hidden="true"
      />

      <div className="relative flex h-full w-full items-center justify-center p-6 sm:p-8">
        {variant === "smarttrack" && <SmartTrackPlate />}
        {variant === "smartbaby" && <SmartBabyPlate />}
        {variant === "kindnesscity" && <KindnessCityPlate />}
        {variant === "xlri" && <XlriPlate />}
        {variant === "mango" && <MangoPlate />}
        {variant === "lpa" && <LpaPlate />}
      </div>

      {showCaption ? (
        <span className="pointer-events-none absolute right-3 bottom-2.5 font-mono text-[10px] tracking-[0.14em] text-muted uppercase">
          Representative preview
        </span>
      ) : null}
    </div>
  );
}

function SmartTrackPlate() {
  return (
    <div className="grid w-full max-w-[360px] grid-cols-12 gap-3">
      {/* Storefront frame */}
      <div className="col-span-7 rounded-lg border border-border-subtle bg-surface p-3.5 shadow-2xl">
        <div className="mb-3 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            <span className="h-1.5 w-10 rounded-full bg-white/15" />
          </div>
          <span className="font-mono text-[9px] text-muted">NEXT</span>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {[0, 1, 2, 3].map((idx) => (
            <div
              key={idx}
              className="rounded border border-white/[0.06] bg-white/[0.025] p-2"
            >
              <div
                className={cn(
                  "mb-2 h-8 rounded-sm",
                  idx === 0 ? "bg-accent/20 border border-accent/25" : "bg-white/[0.05]"
                )}
              />
              <div className="h-1.5 w-3/4 rounded-full bg-white/15" />
              <div className="mt-1.5 h-1 w-1/2 rounded-full bg-white/10" />
            </div>
          ))}
        </div>
      </div>
      {/* Admin portal frame */}
      <div className="col-span-5 flex flex-col justify-between rounded-lg border border-border-subtle bg-surface/90 p-3.5">
        <div>
          <div className="mb-3 flex items-center justify-between">
            <span className="h-1.5 w-8 rounded-full bg-white/20" />
            <span className="font-mono text-[9px] text-accent">NG</span>
          </div>
          <div className="space-y-2">
            {[0, 1, 2, 3].map((row) => (
              <div
                key={row}
                className="flex items-center justify-between rounded bg-white/[0.03] px-2 py-1.5"
              >
                <span className="h-1.5 w-10 rounded-full bg-white/15" />
                <span
                  className={cn(
                    "h-1.5 w-3 rounded-full",
                    row === 1 ? "bg-accent/70" : "bg-white/10"
                  )}
                />
              </div>
            ))}
          </div>
        </div>
        <div className="mt-3 flex items-center justify-between border-t border-white/[0.06] pt-2">
          <span className="font-mono text-[8px] text-muted">GQL + REST</span>
          <span className="h-1.5 w-1.5 rounded-full bg-accent/80" />
        </div>
      </div>
    </div>
  );
}

function SmartBabyPlate() {
  return (
    <div className="w-full max-w-[330px] rounded-lg border border-border-subtle bg-surface p-4 shadow-2xl">
      <div className="mb-4 flex items-center justify-between border-b border-white/[0.06] pb-3">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-accent/80" />
          <span className="h-1.5 w-14 rounded-full bg-white/20" />
        </div>
        <span className="rounded-full border border-accent/30 bg-accent/10 px-2 py-0.5 font-mono text-[8px] text-accent">
          SSR
        </span>
      </div>
      <div className="mb-3 rounded-md border border-white/[0.06] bg-white/[0.025] p-3">
        <div className="flex items-center justify-between">
          <div className="space-y-1.5">
            <div className="h-2 w-24 rounded-full bg-white/25" />
            <div className="h-1.5 w-32 rounded-full bg-white/10" />
          </div>
          <div className="h-10 w-10 rounded-full border border-accent/25 bg-accent/10" />
        </div>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="rounded-md border border-white/[0.05] bg-white/[0.02] p-2"
          >
            <div className="mb-2 h-9 rounded-sm bg-white/[0.05]" />
            <div className="h-1.5 w-full rounded-full bg-white/15" />
            <div className="mt-1 h-1 w-2/3 rounded-full bg-accent/40" />
          </div>
        ))}
      </div>
    </div>
  );
}

function KindnessCityPlate() {
  return (
    <div className="w-full max-w-[340px] space-y-3">
      {/* Host Shell */}
      <div className="rounded-lg border border-accent/30 bg-surface px-4 py-2.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-accent" />
            <span className="font-mono text-[9px] tracking-wider text-foreground/85">
              HOST SHELL · MODULE FEDERATION
            </span>
          </div>
          <span className="font-mono text-[8px] text-accent">REACT</span>
        </div>
      </div>
      {/* Connector lines */}
      <div className="grid grid-cols-3 gap-2 px-6">
        <div className="mx-auto h-4 w-px bg-white/15" />
        <div className="mx-auto h-4 w-px bg-accent/50" />
        <div className="mx-auto h-4 w-px bg-white/15" />
      </div>
      {/* Federated Remotes */}
      <div className="grid grid-cols-3 gap-2.5">
        {["Campaigns", "Donations", "Education"].map((label, idx) => (
          <div
            key={label}
            className={cn(
              "rounded-lg border bg-surface/95 p-3",
              idx === 1 ? "border-accent/35" : "border-border-subtle"
            )}
          >
            <div className="mb-2.5 h-1.5 w-8 rounded-full bg-white/20" />
            <div className="space-y-1.5">
              <div className="h-1 w-full rounded-full bg-white/10" />
              <div className="h-1 w-3/4 rounded-full bg-white/10" />
            </div>
            <div className="mt-3 font-mono text-[8px] tracking-wide text-secondary">
              {label}
            </div>
          </div>
        ))}
      </div>
      {/* Shared layer */}
      <div className="flex items-center justify-between rounded-md border border-white/[0.06] bg-white/[0.02] px-3.5 py-2">
        <span className="font-mono text-[8px] tracking-wider text-muted">
          APOLLO CLIENT · REDUX
        </span>
        <span className="font-mono text-[8px] text-secondary">GRAPHQL</span>
      </div>
    </div>
  );
}

function XlriPlate() {
  return (
    <div className="w-full max-w-[350px] rounded-lg border border-border-subtle bg-surface p-3.5 shadow-2xl">
      <div className="mb-3 flex gap-2">
        {/* Sidebar mock */}
        <div className="w-16 shrink-0 space-y-2 rounded bg-white/[0.025] p-2">
          <div className="mb-3 h-2 w-8 rounded-full bg-accent/70" />
          {[0, 1, 2, 3, 4].map((item) => (
            <div
              key={item}
              className={cn(
                "h-1.5 rounded-full",
                item === 1 ? "w-full bg-white/30" : "w-3/4 bg-white/10"
              )}
            />
          ))}
        </div>
        {/* Main grid mock */}
        <div className="flex-1 space-y-2.5">
          <div className="grid grid-cols-3 gap-2">
            {[0, 1, 2].map((k) => (
              <div
                key={k}
                className="rounded border border-white/[0.06] bg-white/[0.02] p-2"
              >
                <div className="h-1 w-6 rounded-full bg-white/15" />
                <div
                  className={cn(
                    "mt-2 h-2.5 w-10 rounded-sm",
                    k === 0 ? "bg-accent/35" : "bg-white/15"
                  )}
                />
              </div>
            ))}
          </div>
          <div className="rounded border border-white/[0.06] bg-white/[0.02] p-2.5">
            <div className="mb-2 flex justify-between border-b border-white/[0.05] pb-1.5">
              <span className="h-1.5 w-12 rounded-full bg-white/20" />
              <span className="h-1.5 w-8 rounded-full bg-white/15" />
              <span className="h-1.5 w-8 rounded-full bg-white/15" />
            </div>
            {[0, 1, 2].map((r) => (
              <div key={r} className="mt-2 flex items-center justify-between">
                <span className="h-1.5 w-16 rounded-full bg-white/12" />
                <span className="h-1.5 w-10 rounded-full bg-white/10" />
                <span
                  className={cn(
                    "h-1.5 w-6 rounded-full",
                    r === 1 ? "bg-accent/60" : "bg-white/12"
                  )}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="flex items-center justify-between border-t border-white/[0.06] pt-2">
        <span className="font-mono text-[8px] text-muted">UNIVERSITY ERP</span>
        <span className="font-mono text-[8px] text-secondary">APOLLO · REDUX</span>
      </div>
    </div>
  );
}

function MangoPlate() {
  return (
    <div className="w-full max-w-[340px] space-y-2.5">
      <div className="flex items-center justify-between rounded-lg border border-border-subtle bg-surface px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-sm bg-accent" />
          <span className="font-mono text-[9px] tracking-wider text-foreground/85">
            LEARNING MODULES
          </span>
        </div>
        <span className="font-mono text-[8px] text-muted">MFE</span>
      </div>
      <div className="grid grid-cols-2 gap-2.5">
        {[
          { tag: "01", label: "Catalog", active: false },
          { tag: "02", label: "Workspace", active: true },
          { tag: "03", label: "Assessments", active: false },
          { tag: "04", label: "Progress", active: false },
        ].map((mod) => (
          <div
            key={mod.tag}
            className={cn(
              "rounded-lg border p-3 transition-colors",
              mod.active
                ? "border-accent/40 bg-accent/[0.07]"
                : "border-border-subtle bg-surface"
            )}
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[8px] text-accent">{mod.tag}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
            </div>
            <div className="mt-3 text-xs font-medium text-foreground/90">
              {mod.label}
            </div>
            <div className="mt-2 flex gap-1">
              <span className="h-1 flex-1 rounded-full bg-white/15" />
              <span
                className={cn(
                  "h-1 w-6 rounded-full",
                  mod.active ? "bg-accent/70" : "bg-white/10"
                )}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function LpaPlate() {
  return (
    <div className="w-full max-w-[340px] rounded-lg border border-border-subtle bg-surface p-4 shadow-2xl">
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-accent" />
          <span className="font-mono text-[9px] tracking-wider text-foreground/85">
            DATASHEET BUILDER
          </span>
        </div>
        <span className="rounded border border-white/10 bg-white/[0.03] px-1.5 py-0.5 font-mono text-[8px] text-secondary">
          MULTI-LOGIN
        </span>
      </div>
      <div className="space-y-2 rounded-md border border-white/[0.06] bg-white/[0.02] p-3">
        {[
          { w: "w-3/5", accent: true },
          { w: "w-4/5", accent: false },
          { w: "w-2/3", accent: false },
          { w: "w-1/2", accent: false },
        ].map((line, i) => (
          <div key={i} className="flex items-center gap-3">
            <span className="h-1.5 w-12 rounded-full bg-white/15" />
            <span
              className={cn(
                "h-1.5 rounded-full",
                line.w,
                line.accent ? "bg-accent/55" : "bg-white/10"
              )}
            />
          </div>
        ))}
      </div>
      <div className="mt-3 flex items-center justify-between">
        <div className="flex gap-1.5">
          <span className="h-5 w-12 rounded border border-white/10 bg-white/[0.03]" />
          <span className="h-5 w-12 rounded border border-white/10 bg-white/[0.03]" />
        </div>
        <span className="rounded bg-accent/20 px-2.5 py-1 font-mono text-[8px] text-accent">
          EXPORT PDF
        </span>
      </div>
    </div>
  );
}
