"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/cn";
import { getMemorialBySlug, MEMORIALS } from "@/lib/memorials";

interface LogLine {
  readonly id: number;
  readonly kind: "input" | "output" | "error";
  readonly text: string;
}

interface CommandSpec {
  readonly cmd: string;
  readonly desc: string;
}

const COMMANDS: readonly CommandSpec[] = [
  { cmd: "help", desc: "List all available commands" },
  { cmd: "archive", desc: "Open the Tombstone Archive" },
  { cmd: "timeline", desc: "Open the Chronicle of Decay" },
  { cmd: "list", desc: "List every memorial slug" },
  { cmd: "summon [slug]", desc: "Jump to a memorial entry" },
  { cmd: "chaos_mode", desc: "??? do not run this ???" },
  { cmd: "clear", desc: "Clear the terminal log" },
  { cmd: "exit", desc: "Return to the surface" },
];

const NAVIGATION_DELAY_MS = 400;

let logIdCounter = 0;

function makeLine(kind: LogLine["kind"], text: string): LogLine {
  return { id: logIdCounter++, kind, text };
}

const INITIAL_LOG: readonly LogLine[] = [
  makeLine("output", "GRAVEYARD_OS v4.02 // TERMINAL_ACCESS // LEVEL_01_ARCHIVIST"),
  makeLine("output", "Connection established. Type 'help' for a list of commands."),
];

/**
 * Full-page terminal console. Commands resolve to client-side navigation
 * across the site (archive, timeline, memorials, chaos mode) with a short
 * "routing" message logged before each redirect.
 */
export function TerminalConsole() {
  const router = useRouter();
  const [log, setLog] = useState<readonly LogLine[]>(INITIAL_LOG);
  const [value, setValue] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const logEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [log]);

  const append = (...lines: readonly LogLine[]) => {
    setLog((prev) => [...prev, ...lines]);
  };

  const navigateTo = (path: string, message: string) => {
    append(makeLine("output", message));
    setTimeout(() => router.push(path), NAVIGATION_DELAY_MS);
  };

  const runCommand = (raw: string) => {
    const command = raw.trim();
    if (command.length === 0) return;

    append(makeLine("input", command));
    const normalized = command.toLowerCase();
    const [name, ...args] = normalized.split(/\s+/);

    switch (name) {
      case "help": {
        append(...COMMANDS.map((c) => makeLine("output", `> ${c.cmd.padEnd(16, " ")} — ${c.desc}`)));
        break;
      }
      case "clear": {
        setLog([]);
        break;
      }
      case "archive": {
        navigateTo("/archive", "ROUTING_TO :: TOMBSTONE_ARCHIVE...");
        break;
      }
      case "timeline": {
        navigateTo("/timeline", "ROUTING_TO :: CHRONICLE_OF_DECAY...");
        break;
      }
      case "list": {
        append(...MEMORIALS.map((memorial) => makeLine("output", `> ${memorial.slug.padEnd(16, " ")} ${memorial.hexId}`)));
        break;
      }
      case "summon": {
        const slug = args.join("-");
        const memorial = getMemorialBySlug(slug);
        if (memorial) {
          navigateTo(memorial.href, `SUMMONING :: ${memorial.name.toUpperCase()}...`);
        } else {
          append(makeLine("error", `ENTRY_NOT_FOUND :: ${slug || "(no slug provided)"}`));
        }
        break;
      }
      case "chaos_mode": {
        navigateTo("/chaos", "WARNING :: STABILITY_PROTOCOLS_DISENGAGED...");
        break;
      }
      case "exit": {
        navigateTo("/", "RETURNING_TO_SURFACE...");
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
      <div className="w-full max-w-3xl border border-ghost-green/30 bg-surface-lowest/80 shadow-[0_0_50px_rgba(107,251,154,0.15)] backdrop-blur-2xl">
        {/* Window chrome */}
        <div className="flex items-center justify-between border-b border-ghost-green/10 bg-surface-high px-4 py-2">
          <div className="flex items-center gap-3">
            <div className="flex gap-1.5">
              <span className="h-2 w-2 rounded-full bg-corrupted-red/40" />
              <span className="h-2 w-2 rounded-full bg-dead-purple-bright/40" />
              <span className="h-2 w-2 rounded-full bg-ghost-green/40" />
            </div>
            <span className="font-mono text-[10px] uppercase tracking-widest text-ghost-green/60">
              TERMINAL_ACCESS // LEVEL_01_ARCHIVIST
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 animate-pulse rounded-full bg-ghost-green" />
            <span className="font-mono text-[10px] uppercase text-ghost-green">Connection Active</span>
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
                  line.kind === "output" && "text-ghost-green/70",
                  line.kind === "error" && "text-corrupted-red",
                )}
              >
                {line.kind === "input" ? `> ${line.text}` : line.text}
              </p>
            ))}
            <div ref={logEndRef} />
          </div>

          <form onSubmit={handleSubmit} className="flex items-center gap-3 border-t border-ghost-green/10 pt-4">
            <span className="flex-shrink-0 text-lg font-bold text-ghost-green">&gt;</span>
            <input
              ref={inputRef}
              autoFocus
              autoComplete="off"
              type="text"
              value={value}
              onChange={(event) => setValue(event.target.value)}
              placeholder="awaiting_instruction..."
              className="w-full border-none bg-transparent p-0 font-mono text-lg font-bold uppercase text-ghost-green placeholder:text-ghost-green/20 focus:outline-none focus:ring-0"
            />
          </form>
        </div>
      </div>
    </div>
  );
}
