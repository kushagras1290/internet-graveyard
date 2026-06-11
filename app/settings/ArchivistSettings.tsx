"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";
import { GlassCard } from "@/components/ui/GlassCard";
import { Chip } from "@/components/ui/Chip";
import { Button } from "@/components/ui/Button";
import { TerminalInput } from "@/components/ui/TerminalInput";
import { CheckIcon } from "@/components/ui/icons";

const DEFAULT_DISPLAY_NAME = "user_0x4F2A";

const FAVORITE_CATEGORIES = ["SOCIAL", "VIDEO", "AUDIO", "GAMES", "MOBILE", "MESSAGING"] as const;
type FavoriteCategory = (typeof FAVORITE_CATEGORIES)[number];

const PURGE_FEEDBACK_PREFIX = "SESSION_PURGED // 0x";
const SAVE_FEEDBACK_PREFIX = "PREFERENCES_SAVED // 0x";

/** Generates a fabricated 8-character uppercase hex string for inline confirmations. */
function generateFakeHex(): string {
  return Math.floor(Math.random() * 0xffffffff)
    .toString(16)
    .toUpperCase()
    .padStart(8, "0");
}

interface ToggleSwitchProps {
  readonly id: string;
  readonly label: string;
  readonly description: string;
  readonly checked: boolean;
  readonly onChange: (next: boolean) => void;
}

/** Reusable accessible toggle switch with a sliding knob. */
function ToggleSwitch({ id, label, description, checked, onChange }: ToggleSwitchProps) {
  return (
    <div className="flex items-center justify-between gap-6 border border-outline-variant/30 bg-surface-low/40 p-4">
      <div>
        <p className="font-mono text-sm text-on-surface">{label}</p>
        <p className="mt-1 font-mono text-xs text-on-surface-variant/70">{description}</p>
      </div>
      <button
        type="button"
        id={id}
        role="switch"
        aria-checked={checked ? "true" : "false"}
        aria-label={label}
        onClick={() => onChange(!checked)}
        className={cn(
          "relative h-6 w-11 shrink-0 border transition-colors duration-300 focus-ghost",
          checked ? "border-ghost-green bg-ghost-green/30" : "border-outline-variant bg-surface-high",
        )}
      >
        <span
          className={cn(
            "absolute top-0.5 left-0.5 h-4 w-4 transition-transform duration-300",
            checked ? "translate-x-5 bg-ghost-green" : "translate-x-0 bg-outline",
          )}
        />
      </button>
    </div>
  );
}

/**
 * Archivist Settings: client-side preference center with display toggles,
 * a profile editor, a category picker, and a (fake) danger zone — all
 * backed by local React state with no persistence.
 */
export function ArchivistSettings() {
  const [reduceMotion, setReduceMotion] = useState(false);
  const [disableCursorTrail, setDisableCursorTrail] = useState(false);
  const [highContrast, setHighContrast] = useState(false);

  const [displayName, setDisplayName] = useState(DEFAULT_DISPLAY_NAME);
  const [favoriteCategory, setFavoriteCategory] = useState<FavoriteCategory>("SOCIAL");

  const [purgeFeedback, setPurgeFeedback] = useState<string | null>(null);
  const [saveFeedback, setSaveFeedback] = useState<string | null>(null);

  const handlePurge = () => {
    setPurgeFeedback(`${PURGE_FEEDBACK_PREFIX}${generateFakeHex()} — no actual data was harmed`);
  };

  const handleSave = () => {
    setSaveFeedback(`${SAVE_FEEDBACK_PREFIX}${generateFakeHex()}`);
  };

  return (
    <div className="flex flex-col gap-(--spacing-gutter)">
      {/* DISPLAY */}
      <GlassCard className="flex flex-col gap-6">
        <h2 className="border-b border-outline-variant/20 pb-3 font-mono text-label-mono uppercase tracking-[0.3em] text-ghost-green">
          Display
        </h2>
        <div className="flex flex-col gap-4">
          <ToggleSwitch
            id="reduce-motion"
            label="REDUCE_MOTION"
            description="Disables ambient animation, flicker, and parallax effects."
            checked={reduceMotion}
            onChange={setReduceMotion}
          />
          <ToggleSwitch
            id="disable-cursor-trail"
            label="DISABLE_CURSOR_TRAIL"
            description="Stops ghost particles from spawning as the cursor moves."
            checked={disableCursorTrail}
            onChange={setDisableCursorTrail}
          />
          <ToggleSwitch
            id="high-contrast"
            label="HIGH_CONTRAST_MODE"
            description="Increases text and border contrast across the archive."
            checked={highContrast}
            onChange={setHighContrast}
          />
        </div>
      </GlassCard>

      {/* ARCHIVIST_PROFILE */}
      <GlassCard className="flex flex-col gap-6">
        <h2 className="border-b border-outline-variant/20 pb-3 font-mono text-label-mono uppercase tracking-[0.3em] text-ghost-green">
          Archivist_Profile
        </h2>
        <div className="flex flex-col gap-2">
          <label htmlFor="display-name" className="font-mono text-label-caps uppercase tracking-widest text-on-surface-variant">
            Display Name
          </label>
          <TerminalInput
            id="display-name"
            type="text"
            value={displayName}
            onChange={(event) => setDisplayName(event.target.value)}
            spellCheck={false}
          />
        </div>
        <div className="flex flex-col gap-3">
          <span className="font-mono text-label-caps uppercase tracking-widest text-on-surface-variant">
            Favorite Category
          </span>
          <div className="flex flex-wrap gap-3">
            {FAVORITE_CATEGORIES.map((category) => {
              const selected = favoriteCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={selected ? "true" : "false"}
                  onClick={() => setFavoriteCategory(category)}
                  className={cn(
                    "border px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider transition-colors duration-200 focus-ghost",
                    selected
                      ? "border-ghost-green/40 bg-ghost-green/10 text-ghost-green"
                      : "border-outline-variant bg-transparent text-on-surface-variant hover:border-ghost-green/30 hover:text-ghost-green",
                  )}
                >
                  {selected && <CheckIcon className="mr-1 inline-block h-3 w-3" />}
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </GlassCard>

      {/* DANGER_ZONE */}
      <GlassCard className="flex flex-col gap-6 border-corrupted-red/20">
        <h2 className="border-b border-corrupted-red/20 pb-3 font-mono text-label-mono uppercase tracking-[0.3em] text-corrupted-red">
          Danger_Zone
        </h2>
        <p className="font-mono text-sm text-on-surface-variant">
          Purging your local session clears in-memory preferences and cached ghost data for this visit
          only. Nothing is sent anywhere, and nothing on the server is affected.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <Button type="button" variant="danger" onClick={handlePurge}>
            PURGE_LOCAL_SESSION
          </Button>
          {purgeFeedback && (
            <p className="font-mono text-xs uppercase tracking-widest text-corrupted-red">{purgeFeedback}</p>
          )}
        </div>
      </GlassCard>

      {/* SAVE */}
      <div className="flex flex-col gap-3 border border-outline-variant/30 bg-surface-lowest p-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-mono text-xs text-on-surface-variant">
          Preferences are stored in memory for this session only. Nothing is sent to the server.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          {saveFeedback && (
            <p className="font-mono text-xs uppercase tracking-widest text-ghost-green-bright">{saveFeedback}</p>
          )}
          <Button type="button" variant="primary" onClick={handleSave}>
            SAVE_PREFERENCES
          </Button>
        </div>
      </div>

      {/* Status reflection of toggles, for clarity */}
      <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-on-surface-variant">
        <span>CURRENT_STATE:</span>
        <Chip status={reduceMotion ? "active" : "lost"} label={`REDUCE_MOTION:${reduceMotion ? "ON" : "OFF"}`} />
        <Chip
          status={disableCursorTrail ? "active" : "lost"}
          label={`CURSOR_TRAIL:${disableCursorTrail ? "ON" : "OFF"}`}
        />
        <Chip status={highContrast ? "active" : "lost"} label={`HIGH_CONTRAST:${highContrast ? "ON" : "OFF"}`} />
      </div>
    </div>
  );
}
