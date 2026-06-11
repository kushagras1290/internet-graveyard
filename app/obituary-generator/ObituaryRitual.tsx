"use client";

import { useRef, useState, type FormEvent, type ReactNode } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/lib/cn";
import { EPITAPH_TONES, generateEpitaph, generateRelicId, type EpitaphTone } from "@/lib/epitaph";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { TerminalInput } from "@/components/ui/TerminalInput";
import { TerminalTextarea } from "@/components/ui/TerminalTextarea";
import { BoltIcon, DownloadIcon, ShareIcon } from "@/components/ui/icons";

const RELIC_IMAGE_URL =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCd4w3R_Xz1daKbC-2KVmls7oWvZtaHrY5ENlX0PwVsCPakWEAmaN81hTgW_uL2NdGAaHD1P4ALhA1cFZ16WCZgUq6mjvOzFUAbEjMJ6q5sdS_FoW4OaKGFckMpLP5L2MWYBuxqCMJmE8szjX3RwgeWlNHGxmY5m2vv6B6KGbhFohTkELqxOH4Dhv_EmHWGnEipL2yOEqEcVrDETAiVtvWzsPuvKecD0AqD3hj5yGfHgvzPW1Yr2IdF4hQg3Attlp8CbcomNDZn2mbq";

interface ObituaryFormState {
  readonly productName: string;
  readonly type: string;
  readonly birthYear: string;
  readonly deathYear: string;
  readonly cause: string;
  readonly tone: EpitaphTone;
}

interface ObituaryResult {
  readonly id: string;
  readonly name: string;
  readonly type: string;
  readonly years: string;
  readonly epitaph: string;
}

const INITIAL_FORM_STATE: ObituaryFormState = {
  productName: "",
  type: "",
  birthYear: "",
  deathYear: "",
  cause: "",
  tone: "Dramatic",
};

interface StepHeaderProps {
  readonly index: string;
  readonly title: string;
}

function StepHeader({ index, title }: StepHeaderProps) {
  return (
    <div className="mb-8 flex items-center gap-4">
      <span className="font-mono text-label-mono text-ghost-green">{index}</span>
      <h2 className="font-mono text-label-caps uppercase tracking-widest text-on-surface">{title}</h2>
      <div className="separator-fade flex-grow" />
    </div>
  );
}

interface FieldLabelProps {
  readonly children: ReactNode;
}

function FieldLabel({ children }: FieldLabelProps) {
  return (
    <label className="mb-2 block font-mono text-[10px] uppercase tracking-widest text-ghost-green">
      {children}
    </label>
  );
}

/**
 * Multi-step "Obituary Ritual" form: collects details about a defunct
 * product and generates a tone-specific epitaph rendered as a relic card.
 */
export function ObituaryRitual() {
  const [form, setForm] = useState<ObituaryFormState>(INITIAL_FORM_STATE);
  const [result, setResult] = useState<ObituaryResult | null>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  const updateField = <K extends keyof ObituaryFormState>(field: K, value: ObituaryFormState[K]) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const epitaph = generateEpitaph({
      name: form.productName,
      cause: form.cause,
      tone: form.tone,
    });

    setResult({
      id: generateRelicId(),
      name: form.productName.toUpperCase(),
      type: `${form.type.toUpperCase()} // DECOMMISSIONED`,
      years: `${form.birthYear} — ${form.deathYear}`,
      epitaph,
    });

    requestAnimationFrame(() => {
      resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  const handleRestart = () => {
    setResult(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="mx-auto max-w-3xl">
      <GlassCard
        clipCorner
        className={cn("relative overflow-hidden bg-surface-lowest/40 p-8 transition-opacity duration-500 md:p-12", result && "opacity-40")}
      >
        <div className="mb-12 flex items-start justify-between">
          <div>
            <h1 className="flicker-text font-mono text-headline-md tracking-tight text-ghost-green">
              INITIATE_OBITUARY_RITUAL
            </h1>
            <p className="mt-2 font-mono text-label-mono text-outline opacity-60">
              TRANSCRIPTION_PROTOCOL_V4.02
            </p>
          </div>
          <div className="hidden text-right font-mono text-label-mono text-ghost-green/40 sm:block">
            [0x44_AF_99]
            <br />
            STATUS: AWAKE
          </div>
        </div>

        <form className="space-y-16" onSubmit={handleSubmit}>
          <section>
            <StepHeader index="01" title="IDENTIFY_RELICT" />
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              <div>
                <FieldLabel>Product_Name</FieldLabel>
                <TerminalInput
                  required
                  placeholder="e.g. GOOGLE_GLASS"
                  value={form.productName}
                  onChange={(event) => updateField("productName", event.target.value)}
                />
              </div>
              <div>
                <FieldLabel>Type</FieldLabel>
                <TerminalInput
                  required
                  placeholder="e.g. HARDWARE"
                  value={form.type}
                  onChange={(event) => updateField("type", event.target.value)}
                />
              </div>
            </div>
          </section>

          <section>
            <StepHeader index="02" title="CHRONOLOGY" />
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              <div>
                <FieldLabel>Birth_Year</FieldLabel>
                <TerminalInput
                  required
                  type="number"
                  placeholder="2013"
                  value={form.birthYear}
                  onChange={(event) => updateField("birthYear", event.target.value)}
                />
              </div>
              <div>
                <FieldLabel>Death_Year</FieldLabel>
                <TerminalInput
                  required
                  type="number"
                  placeholder="2015"
                  value={form.deathYear}
                  onChange={(event) => updateField("deathYear", event.target.value)}
                />
              </div>
            </div>
          </section>

          <section>
            <StepHeader index="03" title="FATALITY" />
            <div>
              <FieldLabel>Cause_Of_Death</FieldLabel>
              <TerminalTextarea
                required
                rows={4}
                placeholder="Lack of privacy focus and high consumer price point..."
                value={form.cause}
                onChange={(event) => updateField("cause", event.target.value)}
              />
            </div>
          </section>

          <section>
            <StepHeader index="04" title="TONE_RESONANCE" />
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {EPITAPH_TONES.map((tone) => (
                <label key={tone} className="relative cursor-pointer">
                  <input
                    type="radio"
                    name="tone"
                    value={tone}
                    checked={form.tone === tone}
                    onChange={() => updateField("tone", tone)}
                    className="peer sr-only"
                  />
                  <div className="border border-outline-variant px-4 py-3 text-center font-mono text-xs uppercase tracking-widest text-on-surface-variant transition-all peer-checked:border-ghost-green peer-checked:text-ghost-green hover:bg-ghost-green/5">
                    {tone}
                  </div>
                </label>
              ))}
            </div>
          </section>

          <div className="pt-8">
            <Button type="submit" className="group w-full py-6 text-headline-md tracking-tighter">
              SUMMON_EPITAPH
              <BoltIcon className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>
        </form>
      </GlassCard>

      <AnimatePresence>
        {result && (
          <motion.div
            ref={resultRef}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-(--spacing-section-gap) space-y-12"
          >
            <div className="text-center">
              <p className="mb-2 font-mono text-label-mono text-ghost-green">TRANSCRIPTION_COMPLETE</p>
              <h2 className="font-display text-headline-lg uppercase leading-tight tracking-tighter text-on-surface md:text-display-lg">
                DIGITAL_REMAINS_VERIFIED
              </h2>
            </div>

            <div className="relative overflow-hidden border border-ghost-green/20 bg-surface p-8 md:p-16">
              <div className="absolute right-0 top-0 p-4 font-mono text-xs tracking-widest text-ghost-green/30">
                RELIC_ID: {result.id}
              </div>
              <div className="flex flex-col items-center gap-12 md:flex-row md:items-start">
                <div className="relative h-48 w-48 flex-shrink-0 overflow-hidden border border-outline-variant bg-surface-low p-2 md:h-64 md:w-64">
                  <Image
                    src={RELIC_IMAGE_URL}
                    alt=""
                    fill
                    sizes="256px"
                    className="object-cover grayscale opacity-60 transition-all duration-700 hover:grayscale-0"
                  />
                  <div className="pointer-events-none absolute inset-0 border-8 border-surface" />
                </div>
                <div className="flex-grow space-y-8">
                  <header>
                    <div className="mb-2 flex items-center gap-4">
                      <span className="font-mono text-sm tracking-widest text-ghost-green">{result.years}</span>
                      <div className="h-px flex-grow bg-ghost-green/10" />
                    </div>
                    <h3 className="font-display text-headline-lg text-on-surface">{result.name}</h3>
                    <p className="font-mono uppercase tracking-[0.2em] text-outline">{result.type}</p>
                  </header>
                  <p className="font-body text-body-lg italic leading-relaxed text-on-surface">
                    &ldquo;{result.epitaph}&rdquo;
                  </p>
                  <div className="flex gap-6 pt-8">
                    <button
                      type="button"
                      className="flex items-center gap-2 font-mono text-xs text-ghost-green hover:underline"
                    >
                      <ShareIcon className="h-4 w-4" /> EXPORT_RITUAL
                    </button>
                    <button
                      type="button"
                      className="flex items-center gap-2 font-mono text-xs text-on-surface-variant transition-colors hover:text-ghost-green"
                    >
                      <DownloadIcon className="h-4 w-4" /> ARCHIVE_DATA
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-center">
              <button
                type="button"
                onClick={handleRestart}
                className="font-mono text-ghost-green transition-all hover:tracking-widest"
              >
                -- RESTART_CEREMONY --
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
