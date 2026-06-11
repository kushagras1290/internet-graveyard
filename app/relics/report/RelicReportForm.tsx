"use client";

import { useState, type FormEvent } from "react";
import { cn } from "@/lib/cn";
import { GlassCard } from "@/components/ui/GlassCard";
import { TerminalInput } from "@/components/ui/TerminalInput";
import { TerminalTextarea } from "@/components/ui/TerminalTextarea";
import { Button } from "@/components/ui/Button";
import { CheckIcon, SkullIcon } from "@/components/ui/icons";

type RelicCategory = "SOCIAL" | "VIDEO" | "AUDIO" | "GAMES" | "MOBILE" | "MESSAGING" | "UTILITY";

const CATEGORIES: readonly RelicCategory[] = [
  "SOCIAL",
  "VIDEO",
  "AUDIO",
  "GAMES",
  "MOBILE",
  "MESSAGING",
  "UTILITY",
];

const ENTRY_HEX_LENGTH = 8;
const HEX_CHARS = "0123456789ABCDEF";

interface RelicReportData {
  readonly platformName: string;
  readonly category: RelicCategory | null;
  readonly causeOfDeath: string;
  readonly description: string;
  readonly evidenceUrl: string;
}

const EMPTY_REPORT: RelicReportData = {
  platformName: "",
  category: null,
  causeOfDeath: "",
  description: "",
  evidenceUrl: "",
};

/**
 * Generates a fabricated hex entry ID, e.g. "0x4F2A91BC".
 */
function generateEntryId(): string {
  let hex = "";
  for (let i = 0; i < ENTRY_HEX_LENGTH; i += 1) {
    hex += HEX_CHARS[Math.floor(Math.random() * HEX_CHARS.length)];
  }
  return `0x${hex}`;
}

/**
 * Relic Report form: collects details on a newly-discovered dead platform
 * and, on submit, replaces itself with a fabricated terminal confirmation
 * block referencing a generated entry ID. All state is client-side only.
 */
export function RelicReportForm() {
  const [report, setReport] = useState<RelicReportData>(EMPTY_REPORT);
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  const updateField = <K extends keyof RelicReportData>(field: K, value: RelicReportData[K]) => {
    setReport((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (
      report.platformName.trim().length === 0 ||
      report.category === null ||
      report.causeOfDeath.trim().length === 0 ||
      report.description.trim().length === 0
    ) {
      return;
    }

    setSubmittedId(generateEntryId());
  };

  const handleFileAnother = () => {
    setReport(EMPTY_REPORT);
    setSubmittedId(null);
  };

  if (submittedId !== null) {
    return (
      <GlassCard clipCorner className="space-y-6 border border-ghost-green/30 glow-green">
        <div className="flex items-center gap-3 font-mono text-label-mono uppercase tracking-[0.3em] text-ghost-green">
          <CheckIcon className="h-5 w-5" />
          <span>Transmission_Received</span>
        </div>
        <div className="space-y-2 border-t border-outline-variant/20 pt-6 font-mono text-sm text-ghost-green-bright">
          <p className="blink-cursor">REPORT_FILED // ENTRY #{submittedId} QUEUED FOR REVIEW</p>
          <p className="text-on-surface-variant opacity-70">
            STATUS :: PENDING_CLASSIFICATION
          </p>
          <p className="text-on-surface-variant opacity-70">
            PLATFORM :: {report.platformName.toUpperCase()}
          </p>
          <p className="text-on-surface-variant opacity-70">
            CATEGORY :: {report.category}
          </p>
        </div>
        <p className="max-w-xl font-body text-body-md text-on-surface-variant opacity-80">
          Your relic has been logged in the intake queue. An archivist will review entry{" "}
          <span className="font-mono text-ghost-green-bright">#{submittedId}</span> via{" "}
          <span className="font-mono text-ghost-green-bright">/admin/review</span> before it is
          added to the permanent archive.
        </p>
        <div className="flex justify-end">
          <Button type="button" variant="ghost" onClick={handleFileAnother}>
            File_Another_Report
          </Button>
        </div>
      </GlassCard>
    );
  }

  return (
    <GlassCard clipCorner>
      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="flex items-center gap-3 font-mono text-label-mono uppercase tracking-[0.3em] text-ghost-green/60">
          <SkullIcon className="h-5 w-5" />
          <span>New_Relic_Intake</span>
        </div>

        <div className="space-y-2">
          <label className="block font-mono text-label-mono uppercase tracking-widest text-on-surface-variant">
            Platform Name
          </label>
          <TerminalInput
            value={report.platformName}
            onChange={(event) => updateField("platformName", event.target.value)}
            placeholder="e.g. SocialBox, GeoPulse..."
            required
          />
        </div>

        <div className="space-y-3">
          <label className="block font-mono text-label-mono uppercase tracking-widest text-on-surface-variant">
            Category
          </label>
          <div className="flex flex-wrap gap-3" role="group" aria-label="Relic category">
            {CATEGORIES.map((category) => {
              const active = report.category === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={active ? "true" : "false"}
                  onClick={() => updateField("category", category)}
                  className={cn(
                    "border px-4 py-2 font-mono text-xs uppercase tracking-widest transition-all focus-ghost",
                    active
                      ? "border-ghost-green bg-ghost-green/10 text-ghost-green"
                      : "border-outline-variant text-on-surface-variant hover:border-ghost-green/40 hover:text-ghost-green",
                  )}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-2">
          <label className="block font-mono text-label-mono uppercase tracking-widest text-on-surface-variant">
            Cause of Death
          </label>
          <TerminalInput
            value={report.causeOfDeath}
            onChange={(event) => updateField("causeOfDeath", event.target.value)}
            placeholder="e.g. ACQUISITION_NEGLECT, LOW_ADOPTION..."
            required
          />
        </div>

        <div className="space-y-2">
          <label className="block font-mono text-label-mono uppercase tracking-widest text-on-surface-variant">
            Eulogy / Description
          </label>
          <TerminalTextarea
            rows={5}
            value={report.description}
            onChange={(event) => updateField("description", event.target.value)}
            placeholder="What was it, what happened, and why does it matter?"
            required
          />
        </div>

        <div className="space-y-2">
          <label className="block font-mono text-label-mono uppercase tracking-widest text-on-surface-variant">
            Evidence URL <span className="text-on-surface-variant/50 normal-case">(optional)</span>
          </label>
          <TerminalInput
            type="url"
            value={report.evidenceUrl}
            onChange={(event) => updateField("evidenceUrl", event.target.value)}
            placeholder="https://web.archive.org/..."
          />
        </div>

        <div className="flex justify-end border-t border-outline-variant/20 pt-6">
          <Button type="submit" variant="primary">
            File_Report
          </Button>
        </div>
      </form>
    </GlassCard>
  );
}
