"use client";

import { useMemo, useState } from "react";
import { cn } from "@/lib/cn";
import { MEMORIALS, type Memorial } from "@/lib/memorials";
import { formatCount } from "@/lib/format";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SoulButton } from "@/components/ui/SoulButton";
import { SkullIcon, SparkleIcon, HeartIcon } from "@/components/ui/icons";

interface RitualStage {
  readonly step: string;
  readonly title: string;
  readonly icon: typeof SkullIcon;
  readonly body: (memorial: Memorial) => string;
}

const RITUAL_STAGES: readonly RitualStage[] = [
  {
    step: "01",
    title: "ACKNOWLEDGE",
    icon: SkullIcon,
    body: (memorial) =>
      `We gather here, in the glow of dying servers, to acknowledge that ${memorial.name} has fallen silent. Its logs have stopped. Its pings return nothing. We do not look away.`,
  },
  {
    step: "02",
    title: "RELEASE",
    icon: SparkleIcon,
    body: (memorial) =>
      `We release ${memorial.name} from the weight of our expectations. "${memorial.epitaph}" Let those words settle into the archive, unedited and unashamed.`,
  },
  {
    step: "03",
    title: "REMEMBER",
    icon: HeartIcon,
    body: (memorial) =>
      `We commit ${memorial.name} to memory, not as a failure, but as a place we once logged in. May its servers rest, and may its epitaph outlive its uptime.`,
  },
];

const BASE_CANDLE_COUNT = 1_247;

const DEFAULT_MEMORIAL: Memorial = MEMORIALS[0]!;

/**
 * Obituary Ritual: a ceremonial walkthrough for a chosen fallen platform.
 * The user picks a memorial from the archive, reads through a three-stage
 * ritual sequence personalized to that platform, then lights a candle.
 */
export function ObituaryRitual() {
  const [selectedSlug, setSelectedSlug] = useState<string>(DEFAULT_MEMORIAL.slug);

  const selected = useMemo<Memorial>(
    () => MEMORIALS.find((memorial) => memorial.slug === selectedSlug) ?? DEFAULT_MEMORIAL,
    [selectedSlug],
  );

  const candleCount = useMemo(
    () => BASE_CANDLE_COUNT + Math.abs(selected.slug.length * 137 - 91),
    [selected.slug],
  );

  return (
    <>
      {/* Hero */}
      <section className="mb-(--spacing-section-gap) flex flex-col items-center text-center">
        <span className="mb-4 font-mono text-label-mono uppercase tracking-[0.4em] text-ghost-green/60">
          Ceremonial Protocol // Entry Reclamation
        </span>
        <h1 className="mb-6 font-display text-display-lg uppercase leading-none tracking-tighter text-on-surface md:text-7xl">
          Obituary Ritual
        </h1>
        <p className="max-w-2xl font-body text-body-lg text-on-surface-variant">
          Platforms do not simply disappear; they are decommissioned, deprecated, and quietly
          forgotten. This ritual exists to mark that passage with the dignity a few thousand
          lines of legacy code deserve.
        </p>
      </section>

      {/* Platform picker */}
      <section className="mb-(--spacing-section-gap)">
        <SectionHeading
          eyebrow="Step 01"
          title="Choose the Departed"
          align="center"
          className="mb-12"
        />
        <div className="flex flex-wrap justify-center gap-3">
          {MEMORIALS.map((memorial) => {
            const isActive = memorial.slug === selectedSlug;
            return (
              <button
                key={memorial.slug}
                type="button"
                onClick={() => setSelectedSlug(memorial.slug)}
                aria-pressed={isActive ? "true" : "false"}
                className={cn(
                  "border px-4 py-2 font-mono text-[11px] uppercase tracking-widest transition-all duration-300 focus-ghost",
                  isActive
                    ? "border-ghost-green bg-ghost-green/10 text-ghost-green glow-green"
                    : "border-outline-variant bg-surface-low text-on-surface-variant hover:border-ghost-green/40 hover:text-ghost-green",
                )}
              >
                {memorial.name}
              </button>
            );
          })}
        </div>
      </section>

      {/* Ritual sequence */}
      <section className="mb-(--spacing-section-gap)">
        <SectionHeading
          eyebrow="Step 02"
          title="The Ritual Sequence"
          align="center"
          className="mb-12"
        />
        <div className="grid grid-cols-1 gap-(--spacing-gutter) md:grid-cols-3">
          {RITUAL_STAGES.map((stage) => {
            const Icon = stage.icon;
            return (
              <GlassCard key={stage.step} className="flex flex-col gap-4">
                <div className="flex items-center gap-3 border-b border-outline-variant pb-4">
                  <Icon className="h-6 w-6 text-ghost-green" />
                  <h3 className="font-display text-headline-md uppercase tracking-tight text-on-surface">
                    {stage.step}. {stage.title}
                  </h3>
                </div>
                <p className="font-mono text-label-mono leading-relaxed text-on-surface-variant">
                  {stage.body(selected)}
                </p>
              </GlassCard>
            );
          })}
        </div>
      </section>

      {/* Light a candle */}
      <section className="flex flex-col items-center text-center">
        <SectionHeading eyebrow="Step 03" title="Light a Candle" align="center" className="mb-12" />
        <GlassCard className="flex flex-col items-center gap-6 px-12 py-12">
          <SoulButton count={candleCount} className="scale-150" />
          <p className="font-mono text-label-mono text-on-surface-variant">
            <span className="text-ghost-green">{formatCount(candleCount)}</span> candles lit for{" "}
            {selected.name}
          </p>
        </GlassCard>
      </section>
    </>
  );
}
