"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/cn";
import { Button } from "@/components/ui/Button";
import { SkullIcon, WarningIcon } from "@/components/ui/icons";

interface CorruptedRelic {
  readonly hex: string;
  readonly name: string;
  readonly note: string;
}

const CORRUPTED_RELICS: readonly CorruptedRelic[] = [
  { hex: "0xDEAD_0001", name: "FRIEND//STER", note: "memory leak detected" },
  { hex: "0xDEAD_0002", name: "VI_NE.exe", note: "loop overflow" },
  { hex: "0xDEAD_0003", name: "G+_CORE", note: "social graph corrupted" },
  { hex: "0xDEAD_0004", name: "FLASH_RUNTIME", note: "plugin not found" },
  { hex: "0xDEAD_0005", name: "YIK_YAK.dll", note: "anonymous handle lost" },
  { hex: "0xDEAD_0006", name: "QUIBI_STREAM", note: "buffer underrun" },
];

const ERROR_MESSAGES: readonly string[] = [
  "SEGFAULT :: 0x6BFB9A in module GHOST_KERNEL",
  "WARN :: entropy levels exceeded CRITICAL threshold",
  "PANIC :: soul_buffer overflow at offset 0x442",
  "RETRY :: reconnecting to VOID_DEPTH probe...",
  "WARN :: hue-rotation desync, color drift +90deg",
  "ERROR :: stability_protocols.dll failed to load",
  "WARN :: cursor trail particle count unbounded",
  "RETRY :: archivist session 0x89AB lost, restoring...",
  "PANIC :: chaos_jitter exceeded safe amplitude",
  "ERROR :: scanline desync on viewport resize",
];

const ERROR_LOG_INTERVAL_MS = 1100;
const ERROR_LOG_MAX_LINES = 12;

interface LogEntry {
  readonly id: number;
  readonly text: string;
}

/**
 * Chaos Mode: a deliberately unstable rendering of the graveyard, reached
 * via the terminal's `chaos_mode` command. Applies a hue-rotated contrast
 * filter, jittering relic cards, and a live (simulated) error log.
 */
export function ChaosCore() {
  const [log, setLog] = useState<readonly LogEntry[]>([]);

  useEffect(() => {
    let counter = 0;
    const interval = setInterval(() => {
      const entry: LogEntry = {
        id: counter,
        text: ERROR_MESSAGES[counter % ERROR_MESSAGES.length] ?? "",
      };
      counter += 1;
      setLog((prev) => [...prev, entry].slice(-ERROR_LOG_MAX_LINES));
    }, ERROR_LOG_INTERVAL_MS);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="chaos-filter">
      {/* Hero */}
      <section className="flex flex-col items-center px-(--spacing-margin-mobile) pb-(--spacing-section-gap) pt-12 text-center md:px-(--spacing-margin-desktop)">
        <div className="mb-6 inline-flex items-center gap-2 border border-corrupted-red/40 px-3 py-1 text-corrupted-red">
          <WarningIcon className="h-4 w-4 animate-pulse" />
          <span className="font-mono text-label-caps uppercase tracking-widest">CHAOS_MODE // ACTIVE</span>
        </div>
        <h1
          data-text="SYSTEM_INSTABILITY_DETECTED"
          className="glitch-text flicker-text mb-6 max-w-4xl font-display text-display-lg uppercase leading-none tracking-tighter text-ghost-green md:text-[88px]"
        >
          SYSTEM_INSTABILITY_DETECTED
        </h1>
        <p className="max-w-2xl font-mono text-body-lg text-on-surface-variant">
          Stability protocols have been disengaged. Corrupted relics are surfacing from the void at an
          uncontrolled rate. Proceed with caution — or don&rsquo;t.
        </p>
        <div className="mt-12">
          <Button href="/" variant="danger">
            STABILIZE_SYSTEM
          </Button>
        </div>
      </section>

      {/* Corrupted relics grid */}
      <section className="px-(--spacing-margin-mobile) pb-(--spacing-section-gap) md:px-(--spacing-margin-desktop)">
        <div className="mx-auto grid max-w-(--container-max) grid-cols-1 gap-(--spacing-gutter) sm:grid-cols-2 lg:grid-cols-3">
          {CORRUPTED_RELICS.map((relic, index) => (
            <div
              key={relic.hex}
              style={{ animationDelay: `${(index % 4) * 0.05}s` }}
              className="chaos-jitter border border-corrupted-red/30 bg-surface/60 p-6 backdrop-blur-2xl"
            >
              <div className="mb-4 flex items-center justify-between">
                <SkullIcon className="h-6 w-6 text-corrupted-red" />
                <span className="font-mono text-[10px] text-corrupted-red/70">{relic.hex}</span>
              </div>
              <h3
                data-text={relic.name}
                className="glitch-text font-display text-headline-md uppercase text-on-surface"
              >
                {relic.name}
              </h3>
              <p className="mt-2 font-mono text-label-mono text-corrupted-red/70">&gt; {relic.note}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Live error log */}
      <section className="px-(--spacing-margin-mobile) pb-(--spacing-section-gap) md:px-(--spacing-margin-desktop)">
        <div className="mx-auto max-w-(--container-max) border border-corrupted-red/30 bg-surface-lowest p-6">
          <h3 className="mb-4 border-b border-corrupted-red/20 pb-2 font-mono text-label-caps uppercase tracking-widest text-corrupted-red">
            LIVE_ERROR_LOG
          </h3>
          <div className="min-h-64 space-y-1.5 font-mono text-sm">
            {log.length === 0 && <p className="text-on-surface-variant/40">&gt; awaiting telemetry...</p>}
            {log.map((entry) => (
              <p key={entry.id} className={cn("text-corrupted-red/80")}>
                &gt; {entry.text}
              </p>
            ))}
            <p className="blink-cursor text-corrupted-red">&gt;</p>
          </div>
        </div>
      </section>

      {/* Corrupted footer strip */}
      <section className="border-t border-corrupted-red/20 bg-surface-lowest px-(--spacing-margin-mobile) py-12 text-center md:px-(--spacing-margin-desktop)">
        <p className="mb-6 font-mono text-label-caps uppercase tracking-widest text-corrupted-red">
          CONNECTION LOST // SYSTEM_FAILURE_0x000
        </p>
        <div className="flex flex-wrap justify-center gap-8 font-mono text-label-mono">
          <span className="text-outline line-through decoration-corrupted-red">LOGOUT</span>
          <span className="text-outline line-through decoration-corrupted-red">REBOOT</span>
          <Link href="/" className="text-outline underline decoration-dotted transition-colors hover:text-ghost-green">
            REST_IN_PIXELS
          </Link>
        </div>
      </section>
    </div>
  );
}
