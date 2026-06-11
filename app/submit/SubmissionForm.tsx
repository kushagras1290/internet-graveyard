"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { TerminalInput } from "@/components/ui/TerminalInput";
import { TerminalTextarea } from "@/components/ui/TerminalTextarea";
import { cn } from "@/lib/cn";

type Category = "SOCIAL" | "VIDEO" | "AUDIO" | "GAMES" | "MOBILE" | "MESSAGING" | "UTILITY";

const CATEGORIES: readonly Category[] = [
  "SOCIAL",
  "VIDEO",
  "AUDIO",
  "GAMES",
  "MOBILE",
  "MESSAGING",
  "UTILITY",
];

interface SubmissionFormState {
  readonly platformName: string;
  readonly foundedYear: string;
  readonly diedYear: string;
  readonly category: Category | null;
  readonly causeOfDeath: string;
  readonly eulogy: string;
}

const INITIAL_FORM_STATE: SubmissionFormState = {
  platformName: "",
  foundedYear: "",
  diedYear: "",
  category: null,
  causeOfDeath: "",
  eulogy: "",
};

const ENTRY_HEX_LENGTH = 6;
const HEX_CHARS = "0123456789ABCDEF";

/** Generates a fabricated hex entry ID for the confirmation receipt. */
function generateEntryHex(): string {
  let result = "";
  for (let i = 0; i < ENTRY_HEX_LENGTH; i += 1) {
    result += HEX_CHARS[Math.floor(Math.random() * HEX_CHARS.length)];
  }
  return result;
}

/**
 * Client-side relic submission form: platform metadata fields, a
 * single-select category picker, eulogy textarea, and an inline
 * "received" confirmation receipt on submit (no backend call).
 */
export function SubmissionForm() {
  const [form, setForm] = useState<SubmissionFormState>(INITIAL_FORM_STATE);
  const [entryId, setEntryId] = useState<string | null>(null);

  const updateField = <K extends keyof SubmissionFormState>(field: K, value: SubmissionFormState[K]) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const isValid =
    form.platformName.trim().length > 0 &&
    form.foundedYear.trim().length > 0 &&
    form.diedYear.trim().length > 0 &&
    form.category !== null &&
    form.causeOfDeath.trim().length > 0 &&
    form.eulogy.trim().length > 0;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!isValid) return;
    setEntryId(generateEntryHex());
  };

  const handleSubmitAnother = () => {
    setForm(INITIAL_FORM_STATE);
    setEntryId(null);
  };

  if (entryId) {
    return (
      <GlassCard className="space-y-6">
        <div className="flex flex-wrap items-center gap-3">
          <span className="border border-dead-purple/20 bg-dead-purple/10 px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-dead-purple-bright">
            PENDING_REVIEW
          </span>
          <h3 className="font-display text-headline-md text-on-surface">Submission Received</h3>
        </div>
        <p className="font-mono text-label-mono leading-relaxed text-ghost-green">
          SUBMISSION_RECEIVED // ENTRY #0x{entryId} QUEUED // STATUS: PENDING_REVIEW
        </p>
        <p className="font-body text-body-md text-on-surface-variant">
          Your relic, <span className="text-on-surface">{form.platformName}</span>, has entered
          the triage queue. A Crypt Keeper will review it in the Admin Review console before it
          is canonized into the Tombstone Archive.
        </p>
        <Button type="button" variant="ghost" onClick={handleSubmitAnother}>
          SUBMIT_ANOTHER_RELIC
        </Button>
      </GlassCard>
    );
  }

  return (
    <GlassCard>
      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <TerminalInput
            value={form.platformName}
            onChange={(event) => updateField("platformName", event.target.value)}
            placeholder="PLATFORM_NAME (e.g. Friendster)"
            containerClassName="md:col-span-3"
            aria-label="Platform name"
            required
          />
          <TerminalInput
            value={form.foundedYear}
            onChange={(event) => updateField("foundedYear", event.target.value)}
            placeholder="FOUNDED_YEAR (e.g. 2002)"
            inputMode="numeric"
            aria-label="Founded year"
            required
          />
          <TerminalInput
            value={form.diedYear}
            onChange={(event) => updateField("diedYear", event.target.value)}
            placeholder="DIED_YEAR (e.g. 2015)"
            inputMode="numeric"
            aria-label="Died year"
            required
          />
          <TerminalInput
            value={form.causeOfDeath}
            onChange={(event) => updateField("causeOfDeath", event.target.value)}
            placeholder="CAUSE_OF_DEATH (e.g. Acquired and shut down)"
            aria-label="Cause of death"
            required
          />
        </div>

        {/* Category picker */}
        <div className="border-t border-outline-variant pt-4">
          <span className="mb-3 block font-mono text-label-mono uppercase tracking-widest text-ghost-green">
            CATEGORY
          </span>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Select a category">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => updateField("category", category)}
                aria-pressed={form.category === category ? "true" : "false"}
                className={cn(
                  "border px-4 py-2 font-mono text-label-mono uppercase tracking-widest transition-all duration-300 focus-ghost",
                  form.category === category
                    ? "border-ghost-green bg-ghost-green text-void"
                    : "border-outline-variant text-on-surface-variant hover:border-ghost-green/40 hover:text-ghost-green",
                )}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Eulogy */}
        <TerminalTextarea
          value={form.eulogy}
          onChange={(event) => updateField("eulogy", event.target.value)}
          placeholder="EULOGY... write the platform's epitaph here."
          rows={5}
          aria-label="Eulogy"
          required
        />

        <div className="flex flex-col items-start gap-4 border-t border-outline-variant pt-6 md:flex-row md:items-center md:justify-between">
          <p className="font-mono text-[11px] uppercase tracking-widest text-on-surface-variant/50">
            All fields are required. Submissions are reviewed manually before publication.
          </p>
          <Button type="submit" disabled={!isValid}>
            SUBMIT_FOR_REVIEW
          </Button>
        </div>
      </form>
    </GlassCard>
  );
}
