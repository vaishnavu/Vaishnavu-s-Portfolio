import Image from "next/image";
import { Bike, Camera, Coffee, Compass, Moon } from "lucide-react";
import { PORTFOLIO, type BeyondItem } from "@/data/portfolio";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const ICON_MAP: Record<BeyondItem["icon"], typeof Bike> = {
  bike: Bike,
  compass: Compass,
  coffee: Coffee,
  camera: Camera,
  moon: Moon,
};

export function BeyondCode() {
  const beyondItems: BeyondItem[] = PORTFOLIO.beyond;
  const rides = beyondItems.find((i) => i.id === "rides");
  const brew = beyondItems.find((i) => i.id === "brew");
  const night = beyondItems.find((i) => i.id === "night");
  const compactItems = beyondItems.filter((i) => i.layout === "compact");

  return (
    <section
      id="beyond"
      aria-labelledby="beyond-heading"
      className="border-t border-border-subtle py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div id="beyond-heading">
          <SectionHeading
            index="07"
            eyebrow="Beyond the Code"
            title="Quiet rituals that keep perspective sharp."
            description="Good engineering rarely happens in a vacuum—most clear ideas arrive somewhere between an early ride, a warm cup, and late-night curiosity."
          />
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-12">
          {/* Featured wide photo card — Motorcycle rides */}
          {rides ? (
            <Reveal className="lg:col-span-7">
              <article className="group relative h-full min-h-[340px] overflow-hidden rounded-2xl border border-border-subtle bg-surface sm:min-h-[420px]">
                {rides.image ? (
                  <Image
                    src={rides.image}
                    alt={rides.imageAlt || rides.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover object-center opacity-80 transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                ) : null}
                <div
                  className="absolute inset-0 bg-gradient-to-t from-background via-background/35 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute inset-x-0 bottom-0 p-7 sm:p-9">
                  <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/15 bg-background/60 px-3 py-1 backdrop-blur-sm">
                    <Bike className="h-3.5 w-3.5 text-accent" />
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-foreground/90">
                      On Two Wheels
                    </span>
                  </div>
                  <h3 className="font-display text-2xl font-medium tracking-tight text-foreground sm:text-3xl">
                    {rides.title}
                  </h3>
                  <p className="mt-2 max-w-lg text-sm leading-relaxed text-foreground/75">
                    {rides.description}
                  </p>
                </div>
              </article>
            </Reveal>
          ) : null}

          {/* Right column: two moody photo cards */}
          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {[brew, night].filter((i): i is BeyondItem => Boolean(i)).map((item, idx) => {
              const Icon = ICON_MAP[item.icon];
              return (
                <Reveal key={item.id} delay={0.08 * (idx + 1)}>
                  <article className="group relative min-h-[200px] overflow-hidden rounded-2xl border border-border-subtle bg-surface">
                    {item.image ? (
                      <Image
                        src={item.image}
                        alt={item.imageAlt || item.title}
                        fill
                        sizes="(max-width: 1024px) 50vw, 40vw"
                        className="object-cover object-center opacity-75 transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                    ) : null}
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-background via-background/45 to-transparent"
                      aria-hidden="true"
                    />
                    <div className="relative flex min-h-[200px] flex-col justify-end p-6">
                      <div className="mb-2 flex items-center gap-2 text-accent">
                        <Icon className="h-4 w-4" />
                        <h3 className="font-display text-lg font-medium text-foreground">
                          {item.title}
                        </h3>
                      </div>
                      <p className="max-w-sm text-xs leading-relaxed text-foreground/75">
                        {item.description}
                      </p>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>

          {/* Bottom compact editorial cards */}
          {compactItems.map((item, idx) => {
            const Icon = ICON_MAP[item.icon];
            return (
              <Reveal
                key={item.id}
                delay={0.08 * (idx + 1)}
                className="lg:col-span-6"
              >
                <article className="flex h-full items-start gap-5 rounded-2xl border border-border-subtle bg-surface/65 p-6 transition-colors hover:border-border-strong hover:bg-surface sm:p-7">
                  <span
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border-subtle bg-background text-accent"
                    aria-hidden="true"
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-medium tracking-tight text-foreground">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-secondary">
                      {item.description}
                    </p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
