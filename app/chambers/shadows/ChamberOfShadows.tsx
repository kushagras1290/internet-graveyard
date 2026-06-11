"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/Button";
import { TerminalIcon, WarningIcon } from "@/components/ui/icons";

interface RedactedToken {
  readonly text: string;
  readonly redacted: boolean;
}

interface SealedRelic {
  readonly hexId: string;
  readonly title: string;
  readonly redactedTokens: readonly RedactedToken[];
  readonly fullText: string;
}

const SEALED_RELICS: readonly SealedRelic[] = [
  {
    hexId: "#0xA1_SECTOR_07",
    title: "ORPHANED_DATABASE",
    redactedTokens: [
      { text: "A database cluster tagged", redacted: false },
      { text: "PROJECT_ECHO", redacted: false },
      { text: "was found still accepting writes from", redacted: false },
      { text: "████ deactivated cron jobs", redacted: true },
      { text: ", three years after its parent service was decommissioned.", redacted: false },
    ],
    fullText:
      "A database cluster tagged PROJECT_ECHO was found still accepting writes from 1,204 deactivated cron jobs, three years after its parent service was decommissioned. No engineer on record claims ownership. The schema references a frontend that was never deployed. Query logs show a single recurring request, repeated every 6 hours since 2019, from an IP block that no longer resolves.",
  },
  {
    hexId: "#0xB4_SECTOR_12",
    title: "DELETED_ADMIN_SESSION",
    redactedTokens: [
      { text: "An administrative session token issued to user", redacted: false },
      { text: "████████████", redacted: true },
      { text: "was never revoked after the", redacted: false },
      { text: "PROJECT_ECHO", redacted: false },
      { text: "migration.", redacted: false },
    ],
    fullText:
      "An administrative session token issued to user 0x8F2A_GHOST was never revoked after the PROJECT_ECHO migration. The session remained valid for 1,847 days, granting silent read access to a staging environment that mirrored production user data in real time. The account that issued it was deleted eleven minutes after the token was created.",
  },
  {
    hexId: "#0xC7_SECTOR_19",
    title: "UNRECOVERABLE_BACKUP",
    redactedTokens: [
      { text: "A nightly backup archive labeled", redacted: false },
      { text: "███████████████", redacted: true },
      { text: "was encrypted with a key stored on a decommissioned laptop", redacted: false },
      { text: "████████████████████.", redacted: true },
    ],
    fullText:
      "A nightly backup archive labeled FINAL_FINAL_v3 was encrypted with a key stored on a decommissioned laptop belonging to an engineer whose badge was deactivated in 2017. The laptop was recycled. The archive remains intact, 4.2 terabytes, completely unreadable, occupying a rack in SECTOR_19 that nobody is authorized to power down.",
  },
  {
    hexId: "#0xD2_SECTOR_23",
    title: "PHANTOM_DEPLOYMENT",
    redactedTokens: [
      { text: "A deployment pipeline still runs every Friday at", redacted: false },
      { text: "███:██ UTC", redacted: true },
      { text: ", pushing", redacted: false },
      { text: "PROJECT_ECHO", redacted: false },
      { text: "to a server that returns only 404s.", redacted: false },
    ],
    fullText:
      "A deployment pipeline still runs every Friday at 03:14 UTC, pushing PROJECT_ECHO to a server that returns only 404s. The pipeline has succeeded 312 consecutive times. Disabling it requires credentials belonging to a service account whose owner left no forwarding contact. The 404 page itself was last modified in 2016 and has never been viewed by a human, according to the access logs.",
  },
];

/**
 * Chamber of Shadows: a restricted-sector deep archive of "sealed" relic
 * cards. Each card shows a partially redacted description; clicking
 * REQUEST_DECLASSIFICATION reveals the full in-universe lore for that card.
 */
export function ChamberOfShadows() {
  const [revealedIds, setRevealedIds] = useState<ReadonlySet<string>>(new Set());

  const reveal = (hexId: string) => {
    setRevealedIds((prev) => {
      const next = new Set(prev);
      next.add(hexId);
      return next;
    });
  };

  return (
    <>
      {/* Hero */}
      <section className="mb-(--spacing-section-gap) flex flex-col items-center text-center">
        <div className="mb-6 inline-flex items-center gap-2 border border-corrupted-red/30 px-3 py-1">
          <WarningIcon className="h-4 w-4 text-corrupted-red" />
          <span className="font-mono text-label-caps uppercase tracking-widest text-corrupted-red">
            Access Level: Denied
          </span>
        </div>
        <h1
          data-text="RESTRICTED_SECTOR // CLEARANCE_REQUIRED"
          className="glitch-text flicker-text mb-6 font-display text-display-lg uppercase leading-none tracking-tighter text-on-surface md:text-6xl"
        >
          RESTRICTED_SECTOR // CLEARANCE_REQUIRED
        </h1>
        <p className="max-w-2xl font-body text-body-lg text-on-surface-variant">
          Beyond this point lie the relics too volatile, too incomplete, or too embarrassing to
          catalog publicly. Most records have been redacted pending review by an archivist who no
          longer works here. Proceed at your own epistemic risk.
        </p>
      </section>

      {/* Sealed relics grid */}
      <section className="grid grid-cols-1 gap-(--spacing-gutter) md:grid-cols-2">
        {SEALED_RELICS.map((relic) => {
          const isRevealed = revealedIds.has(relic.hexId);
          return (
            <GlassCard key={relic.hexId} className="flex flex-col gap-4">
              <div className="flex items-center justify-between border-b border-outline-variant pb-4">
                <div className="flex items-center gap-2">
                  <TerminalIcon className="h-5 w-5 text-dead-purple-bright" />
                  <h3 className="font-display text-headline-md uppercase tracking-tight text-on-surface">
                    {relic.title}
                  </h3>
                </div>
                <span className="font-mono text-[10px] uppercase tracking-widest text-on-surface-variant/50">
                  {relic.hexId}
                </span>
              </div>

              <p
                className={cn(
                  "font-mono text-label-mono leading-relaxed transition-opacity duration-700",
                  isRevealed ? "text-on-surface-variant opacity-100" : "opacity-90",
                )}
              >
                {isRevealed
                  ? relic.fullText
                  : relic.redactedTokens.map((token, index) => {
                      if (!token.redacted) {
                        return (
                          <span key={index} className="text-on-surface-variant">
                            {token.text}{" "}
                          </span>
                        );
                      }
                      return (
                        <span
                          key={index}
                          aria-hidden="true"
                          className="bg-on-surface text-on-surface select-none rounded-sm"
                        >
                          {token.text}{" "}
                        </span>
                      );
                    })}
              </p>

              {!isRevealed && (
                <div className="mt-auto pt-2">
                  <Button
                    type="button"
                    variant="ghost"
                    onClick={() => reveal(relic.hexId)}
                    className="w-full"
                  >
                    REQUEST_DECLASSIFICATION
                  </Button>
                </div>
              )}
            </GlassCard>
          );
        })}
      </section>
    </>
  );
}
