"use client";

import { useMemo, useState } from "react";
import { cn } from "@/lib/cn";
import { TerminalInput } from "@/components/ui/TerminalInput";

export type LogLevel = "INFO" | "WARN" | "ERROR" | "DEBUG";

export interface LogEntry {
  readonly id: number;
  readonly timestamp: string;
  readonly level: LogLevel;
  readonly message: string;
}

const LOG_LEVELS: readonly LogLevel[] = ["INFO", "WARN", "ERROR", "DEBUG"];

const LOG_LEVEL_TEXT_CLASSES: Record<LogLevel, string> = {
  INFO: "text-on-surface-variant",
  WARN: "text-dead-purple-bright",
  ERROR: "text-corrupted-red",
  DEBUG: "text-ghost-green/60",
};

const LOG_ENTRIES: readonly LogEntry[] = [
  { id: 1, timestamp: "00:00:01", level: "INFO", message: "[ARCHIVE_INDEXER] Re-indexed 1,024 relics in 2.3s" },
  { id: 2, timestamp: "00:00:04", level: "DEBUG", message: "[SOUL_COUNTER] tick :: counted 8,192 lingering souls" },
  { id: 3, timestamp: "00:00:09", level: "WARN", message: "[SOUL_COUNTER] WARN: vote desync on entry 0x047_TRNTB" },
  { id: 4, timestamp: "00:00:12", level: "INFO", message: "[SCANLINE_DAEMON] Sweep cycle complete, 0 anomalies" },
  { id: 5, timestamp: "00:00:18", level: "ERROR", message: "[GHOSTMAIL_RELAY] ERROR: connection refused on port 4225" },
  { id: 6, timestamp: "00:00:22", level: "DEBUG", message: "[CHAOS_WATCHDOG] heartbeat :: jitter amplitude 0.04rad" },
  { id: 7, timestamp: "00:00:27", level: "INFO", message: "[RELIC_INGESTOR] Ingested relic 'GeoCities_Profile_1998.rel'" },
  { id: 8, timestamp: "00:00:31", level: "WARN", message: "[RELIC_INGESTOR] WARN: checksum mismatch on relic 0x9021-X, retrying" },
  { id: 9, timestamp: "00:00:36", level: "ERROR", message: "[ARCHIVE_INDEXER] ERROR: index shard 0x07 corrupted, rebuilding" },
  { id: 10, timestamp: "00:00:41", level: "INFO", message: "[GHOSTMAIL_RELAY] Reconnected after 3 retries" },
  { id: 11, timestamp: "00:00:45", level: "DEBUG", message: "[VOID_PROBE] depth reading stable at 42.8km" },
  { id: 12, timestamp: "00:00:50", level: "WARN", message: "[CHAOS_WATCHDOG] WARN: entropy levels approaching CRITICAL threshold" },
  { id: 13, timestamp: "00:00:55", level: "INFO", message: "[SOUL_COUNTER] Vote desync on entry 0x047_TRNTB resolved" },
  { id: 14, timestamp: "00:01:01", level: "ERROR", message: "[SCANLINE_DAEMON] ERROR: scanline buffer underrun at offset 0x442" },
  { id: 15, timestamp: "00:01:06", level: "INFO", message: "[ARCHIVE_INDEXER] Index shard 0x07 rebuilt successfully" },
  { id: 16, timestamp: "00:01:10", level: "DEBUG", message: "[RELIC_INGESTOR] queue depth :: 124 relics pending classification" },
  { id: 17, timestamp: "00:01:15", level: "WARN", message: "[GHOSTMAIL_RELAY] WARN: outbound queue exceeds 500 messages" },
  { id: 18, timestamp: "00:01:20", level: "INFO", message: "[CHAOS_WATCHDOG] Stability protocols re-engaged" },
  { id: 19, timestamp: "00:01:24", level: "ERROR", message: "[VOID_PROBE] ERROR: signal lost, reverting to last known depth" },
  { id: 20, timestamp: "00:01:29", level: "DEBUG", message: "[SOUL_COUNTER] tick :: counted 8,201 lingering souls" },
  { id: 21, timestamp: "00:01:34", level: "INFO", message: "[RELIC_INGESTOR] Ingested relic 'Friendster_Testimonial_2004.rel'" },
  { id: 22, timestamp: "00:01:38", level: "WARN", message: "[ARCHIVE_INDEXER] WARN: disk usage on /void/archive at 87%" },
  { id: 23, timestamp: "00:01:43", level: "INFO", message: "[SCANLINE_DAEMON] Sweep cycle complete, 1 anomaly flagged" },
  { id: 24, timestamp: "00:01:48", level: "ERROR", message: "[GHOSTMAIL_RELAY] ERROR: connection refused on port 4225" },
  { id: 25, timestamp: "00:01:53", level: "DEBUG", message: "[CHAOS_WATCHDOG] heartbeat :: jitter amplitude 0.07rad" },
  { id: 26, timestamp: "00:01:59", level: "INFO", message: "[VOID_PROBE] signal reacquired, depth reading 42.9km" },
  { id: 27, timestamp: "00:02:04", level: "WARN", message: "[RELIC_INGESTOR] WARN: relic 0x9021-X failed checksum validation, retrying" },
  { id: 28, timestamp: "00:02:09", level: "INFO", message: "[ARCHIVE_INDEXER] Re-indexed 1,031 relics in 2.1s" },
];

interface LevelToggleProps {
  readonly level: LogLevel;
  readonly active: boolean;
  readonly onToggle: (level: LogLevel) => void;
}

const LEVEL_CHIP_BASE =
  "border px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider transition-colors duration-200 focus-ghost";

const LEVEL_CHIP_ACTIVE_CLASSES: Record<LogLevel, string> = {
  INFO: "border-on-surface-variant/40 bg-on-surface-variant/10 text-on-surface-variant",
  WARN: "border-dead-purple/40 bg-dead-purple/10 text-dead-purple-bright",
  ERROR: "border-corrupted-red/40 bg-corrupted-red/10 text-corrupted-red",
  DEBUG: "border-ghost-green/30 bg-ghost-green/10 text-ghost-green/80",
};

const LEVEL_CHIP_INACTIVE_CLASSES = "border-outline-variant bg-transparent text-outline line-through";

function LevelToggle({ level, active, onToggle }: LevelToggleProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={active ? "true" : "false"}
      onClick={() => onToggle(level)}
      className={cn(LEVEL_CHIP_BASE, active ? LEVEL_CHIP_ACTIVE_CLASSES[level] : LEVEL_CHIP_INACTIVE_CLASSES)}
    >
      {level}
    </button>
  );
}

/**
 * Client-side log viewer: toggle visible log levels and filter by a
 * case-insensitive substring search across log messages.
 */
export function SystemLogViewer() {
  const [visibleLevels, setVisibleLevels] = useState<ReadonlySet<LogLevel>>(
    () => new Set<LogLevel>(LOG_LEVELS),
  );
  const [query, setQuery] = useState("");

  const toggleLevel = (level: LogLevel) => {
    setVisibleLevels((prev) => {
      const next = new Set(prev);
      if (next.has(level)) {
        next.delete(level);
      } else {
        next.add(level);
      }
      return next;
    });
  };

  const filteredEntries = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return LOG_ENTRIES.filter((entry) => {
      if (!visibleLevels.has(entry.level)) return false;
      if (normalizedQuery.length === 0) return true;
      return entry.message.toLowerCase().includes(normalizedQuery);
    });
  }, [query, visibleLevels]);

  return (
    <div className="flex flex-col gap-6">
      {/* Filter bar */}
      <div className="flex flex-col gap-4 border border-outline-variant/30 bg-surface-lowest p-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-mono text-label-caps uppercase tracking-widest text-on-surface-variant">
            Levels
          </span>
          {LOG_LEVELS.map((level) => (
            <LevelToggle key={level} level={level} active={visibleLevels.has(level)} onToggle={toggleLevel} />
          ))}
        </div>
        <div className="w-full sm:w-72">
          <TerminalInput
            type="text"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="grep_message..."
            aria-label="Search log messages"
          />
        </div>
      </div>

      {/* Entry count */}
      <p className="font-mono text-xs uppercase tracking-widest text-on-surface-variant">
        <span className="text-ghost-green">{filteredEntries.length}</span> / {LOG_ENTRIES.length} entries shown
      </p>

      {/* Log block */}
      <div className="border border-outline-variant bg-surface-lowest p-6">
        <div className="flex flex-col gap-1.5 font-mono text-sm">
          {filteredEntries.length === 0 ? (
            <p className="text-on-surface-variant/40">&gt; no entries match current filters.</p>
          ) : (
            filteredEntries.map((entry) => (
              <p key={entry.id} className={cn("whitespace-pre-wrap", LOG_LEVEL_TEXT_CLASSES[entry.level])}>
                <span className="text-outline">[{entry.timestamp}]</span>{" "}
                <span className="font-bold">{entry.level}</span> {entry.message}
              </p>
            ))
          )}
          <p className="blink-cursor text-ghost-green">&gt;</p>
        </div>
      </div>
    </div>
  );
}
