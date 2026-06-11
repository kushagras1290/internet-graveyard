"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { cn } from "@/lib/cn";

interface LogLine {
  readonly id: number;
  readonly kind: "input" | "output" | "error" | "success";
  readonly text: string;
}

interface CommandSpec {
  readonly cmd: string;
  readonly desc: string;
}

const COMMANDS: readonly CommandSpec[] = [
  { cmd: "help", desc: "List all available admin commands" },
  { cmd: "status", desc: "Print full server status report" },
  { cmd: "purge_cache", desc: "Flush the relic cache layer" },
  { cmd: "reindex", desc: "Rebuild the archive search index" },
  { cmd: "clear", desc: "Clear the terminal log" },
];

const STEP_DELAY_MS = 350;

let logIdCounter = 0;

function makeLine(kind: LogLine["kind"], text: string): LogLine {
  return { id: logIdCounter++, kind, text };
}

const INITIAL_LOG: readonly LogLine[] = [
  makeLine("output", "GRAVEYARD_OS v4.02 // ADMIN_TERMINAL // LEVEL_09_ROOT"),
  makeLine("output", "Root session authenticated. Type 'help' for a list of commands."),
];

const STATUS_REPORT: readonly LogLine[] = [
  makeLine("output", "QUERYING_CORE_DAEMONS..."),
  makeLine("output", "> ARCHIVE_INDEXER ............ ONLINE  (uptime 244d 12h)"),
  makeLine("output", "> SOUL_COUNTER ................ ONLINE  (uptime 244d 12h)"),
  makeLine("output", "> SCANLINE_DAEMON ............. ONLINE  (uptime 118d 03h)"),
  makeLine("output", "> CHAOS_WATCHDOG .............. STALE   (last ping 14m ago)"),
  makeLine("output", "> RELIC_INGESTOR .............. ONLINE  (uptime 244d 12h)"),
  makeLine("output", "> GHOSTMAIL_RELAY ............. DEAD    (no heartbeat)"),
  makeLine("output", "CPU_LOAD :: 38%   MEMORY :: 6.2GB / 16GB   VOID_DEPTH :: 42.8km"),
  makeLine("success", "STATUS_REPORT_COMPLETE."),
];

const PURGE_SEQUENCE: readonly LogLine[] = [
  makeLine("output", "PURGE_CACHE :: scanning relic cache layer..."),
  makeLine("output", "PURGE_CACHE :: [#####.....] 42% — clearing stale memorial fragments"),
  makeLine("output", "PURGE_CACHE :: [########..] 81% — clearing thumbnail derivatives"),
  makeLine("output", "PURGE_CACHE :: [##########] 100% — done"),
  makeLine("success", "CACHE_PURGED :: 1.4GB reclaimed across 3,204 objects."),
];

const REINDEX_SEQUENCE: readonly LogLine[] = [
  makeLine("output", "REINDEX :: locking archive write-head..."),
  makeLine("output", "REINDEX :: [###.......] 28% — walking memorial table"),
  makeLine("output", "REINDEX :: [#######...] 67% — rebuilding fragment shards"),
  makeLine("output", "REINDEX :: [##########] 100% — index committed"),
  makeLine("success", "REINDEX_COMPLETE :: 1,024 relics indexed in 2.7s."),
];

/**
 * Admin terminal console: a privileged sibling of the public /terminal,
 * exposing a small fixed set of fabricated administrative diagnostics
 * (status, purge_cache, reindex) inside the same glass terminal chrome.
 */
export function AdminTerminalConsole() {
  const [log, setLog] = useState<readonly LogLine[]>(INITIAL_LOG);
  const [value, setValue] = useState("");
  const [isBusy, setIsBusy] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const logEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [log]);

  const append = (...lines: readonly LogLine[]) => {
    setLog((prev) => [...prev, ...lines]);
  };

  const playSequence = (sequence: readonly LogLine[]) => {
    setIsBusy(true);
    sequence.forEach((line, index) => {
      setTimeout(() => {
        append(line);
        if (index === sequence.length - 1) {
          setIsBusy(false);
        }
      }, (index + 1) * STEP_DELAY_MS);
    });
  };

  const runCommand = (raw: string) => {
    const command = raw.trim();
    if (command.length === 0 || isBusy) return;

    append(makeLine("input", command));
    const normalized = command.toLowerCase();
    const [name] = normalized.split(/\s+/);

    switch (name) {
      case "help": {
        append(...COMMANDS.map((c) => makeLine("output", `> ${c.cmd.padEnd(16, " ")} — ${c.desc}`)));
        break;
      }
      case "clear": {
        setLog([]);
        break;
      }
      case "status": {
        playSequence(STATUS_REPORT);
        break;
      }
      case "purge_cache": {
        playSequence(PURGE_SEQUENCE);
        break;
      }
      case "reindex": {
        playSequence(REINDEX_SEQUENCE);
        break;
      }
      default: {
        append(makeLine("error", `COMMAND_NOT_FOUND :: ${name}`));
      }
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    runCommand(value);
    setValue("");
  };

  return (
    <div
      className="flex min-h-[70vh] items-center justify-center px-(--spacing-margin-mobile) py-(--spacing-section-gap) md:px-(--spacing-margin-desktop)"
      onClick={() => inputRef.current?.focus()}
    >
      <div className="w-full max-w-3xl border border-dead-purple/30 bg-surface-lowest/80 shadow-[0_0_50px_rgba(168,85,247,0.15)] backdrop-blur-2xl">
        {/* Window chrome */}
        <div className="flex items-center justify-between border-b border-dead-purple/10 bg-surface-high px-4 py-2">
          <div className="flex items-center gap-3">
            <div className="flex gap-1.5">
              <span className="h-2 w-2 rounded-full bg-corrupted-red/40" />
              <span className="h-2 w-2 rounded-full bg-dead-purple-bright/40" />
              <span className="h-2 w-2 rounded-full bg-ghost-green/40" />
            </div>
            <span className="font-mono text-[10px] uppercase tracking-widest text-dead-purple-bright/70">
              ADMIN_TERMINAL // LEVEL_09_ROOT
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 animate-pulse rounded-full bg-dead-purple-bright" />
            <span className="font-mono text-[10px] uppercase text-dead-purple-bright">Root Session</span>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 font-mono text-label-mono">
          <div className="mb-4 max-h-96 space-y-1.5 overflow-y-auto pr-2">
            {log.map((line) => (
              <p
                key={line.id}
                className={cn(
                  "whitespace-pre-wrap break-words",
                  line.kind === "input" && "text-on-surface",
                  line.kind === "output" && "text-dead-purple-bright/70",
                  line.kind === "error" && "text-corrupted-red",
                  line.kind === "success" && "text-ghost-green",
                )}
              >
                {line.kind === "input" ? `> ${line.text}` : line.text}
              </p>
            ))}
            <div ref={logEndRef} />
          </div>

          <form onSubmit={handleSubmit} className="flex items-center gap-3 border-t border-dead-purple/10 pt-4">
            <span className="flex-shrink-0 text-lg font-bold text-dead-purple-bright">&gt;</span>
            <input
              ref={inputRef}
              autoFocus
              autoComplete="off"
              type="text"
              value={value}
              onChange={(event) => setValue(event.target.value)}
              disabled={isBusy}
              placeholder={isBusy ? "executing..." : "awaiting_root_instruction..."}
              className="w-full border-none bg-transparent p-0 font-mono text-lg font-bold uppercase text-dead-purple-bright placeholder:text-dead-purple-bright/20 focus:outline-none focus:ring-0 disabled:opacity-50"
            />
            {!isBusy && <span className="blink-cursor text-lg font-bold text-dead-purple-bright">_</span>}
          </form>
        </div>
      </div>
    </div>
  );
}
