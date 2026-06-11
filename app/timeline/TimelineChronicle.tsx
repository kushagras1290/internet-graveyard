"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { cn } from "@/lib/cn";
import { TIMELINE_EVENTS, type TimelineAccent } from "@/lib/timeline";
import { GlassCard } from "@/components/ui/GlassCard";

interface AccentStyle {
  readonly dot: string;
  readonly glow: string;
  readonly ring: string;
  readonly text: string;
  readonly tag: string;
  readonly border: string;
}

const ACCENT_STYLES: Record<TimelineAccent, AccentStyle> = {
  green: {
    dot: "bg-ghost-green",
    glow: "glow-green",
    ring: "border-ghost-green",
    text: "text-ghost-green-bright",
    tag: "border-ghost-green/20 bg-ghost-green/10 text-ghost-green",
    border: "hover:border-ghost-green/40",
  },
  purple: {
    dot: "bg-dead-purple",
    glow: "glow-purple",
    ring: "border-dead-purple",
    text: "text-dead-purple-bright",
    tag: "border-dead-purple/20 bg-dead-purple/10 text-dead-purple-bright",
    border: "hover:border-dead-purple/40",
  },
  red: {
    dot: "bg-corrupted-red",
    glow: "glow-red",
    ring: "border-corrupted-red",
    text: "text-corrupted-red",
    tag: "border-corrupted-red/20 bg-corrupted-red/10 text-corrupted-red",
    border: "hover:border-corrupted-red/40",
  },
};

/**
 * Vertical "Chronicle of Decay" timeline: a center connector line with
 * alternating left/right entries, each revealing on scroll.
 */
export function TimelineChronicle() {
  return (
    <div className="relative">
      <div className="separator-fade absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-ghost-green/40 to-transparent md:block" />

      {TIMELINE_EVENTS.map((event, index) => {
        const accent = ACCENT_STYLES[event.accent];
        const isEven = index % 2 === 0;

        return (
          <div key={event.id} className="relative mb-32 grid grid-cols-1 items-center gap-(--spacing-gutter) md:mb-40 md:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, x: isEven ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className={cn(
                "order-1",
                isEven ? "md:pr-12 md:text-right" : "md:order-2 md:pl-12",
              )}
            >
              <div className={cn("mb-2 font-mono text-label-mono", accent.text)}>{event.id}</div>
              <h2 className={cn("mb-4 font-display text-headline-lg uppercase", accent.text)}>
                {event.title}
              </h2>
              <div className={cn("flex flex-wrap gap-2", isEven ? "md:justify-end" : "md:justify-start")}>
                {event.tags.map((tag) =>
                  tag.href ? (
                    <Link
                      key={tag.label}
                      href={tag.href}
                      className={cn(
                        "border px-2 py-1 font-mono text-[10px] uppercase tracking-tighter transition-colors hover:text-ghost-green-bright",
                        accent.tag,
                      )}
                    >
                      {tag.label}
                    </Link>
                  ) : (
                    <span
                      key={tag.label}
                      className={cn("border px-2 py-1 font-mono text-[10px] uppercase tracking-tighter", accent.tag)}
                    >
                      {tag.label}
                    </span>
                  ),
                )}
              </div>
            </motion.div>

            <div className="absolute left-1/2 top-0 hidden h-8 w-8 -translate-x-1/2 items-center justify-center md:flex">
              <div className={cn("h-4 w-4 rounded-full", accent.dot, accent.glow)} />
              <div className={cn("absolute inset-0 animate-ping rounded-full border opacity-20", accent.ring)} />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
              className={cn("order-2", isEven ? "md:pl-12" : "md:order-1 md:pr-12 md:text-right")}
            >
              <GlassCard clipCorner className={cn("relative overflow-hidden transition-colors duration-500", accent.border)}>
                <div className="mb-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-on-surface-variant opacity-50">
                  <span>ID: {event.id}</span>
                  <span className={accent.text}>{event.year}</span>
                </div>
                <p className="font-body text-body-lg leading-relaxed text-on-surface-variant">
                  {event.description}
                </p>
                {event.status && (
                  <div className={cn("mt-6 border-t border-outline-variant pt-4 font-mono text-label-mono uppercase tracking-widest", accent.text)}>
                    {event.status}
                  </div>
                )}
              </GlassCard>
            </motion.div>
          </div>
        );
      })}

      <div className="mt-12 flex flex-col items-center">
        <div className="h-24 w-px bg-gradient-to-b from-ghost-green to-transparent" />
        <div className="mt-4 font-mono text-label-mono uppercase tracking-widest text-on-surface-variant opacity-40">
          NO FURTHER DATA DETECTED
        </div>
      </div>
    </div>
  );
}
