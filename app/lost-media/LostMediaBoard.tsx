"use client";

import { useMemo, useState } from "react";
import { cn } from "@/lib/cn";
import { Chip, type ChipStatus } from "@/components/ui/Chip";
import { GlassCard } from "@/components/ui/GlassCard";
import { SoulButton } from "@/components/ui/SoulButton";

interface LostMediaEntry {
  readonly hexId: string;
  readonly title: string;
  readonly lastSeen: string;
  readonly status: ChipStatus;
  readonly description: string;
  readonly votes: number;
}

const LOST_MEDIA_ENTRIES: readonly LostMediaEntry[] = [
  {
    hexId: "0x7710_A1",
    title: "The Original Habbo Hotel 'Welcome Lobby' Theme",
    lastSeen: "Last seen: March 2003, in a Flash cache nobody backed up",
    status: "active",
    description:
      "The looping MIDI-to-MP3 hybrid that played in the lobby before the 2004 redesign. Three different forum threads claim to have it. All three links are dead. We believe.",
    votes: 4_200,
  },
  {
    hexId: "0x7710_A2",
    title: "Windows Movie Maker 2.6 'Default Transitions' Pack",
    lastSeen: "Last seen: bundled with XP SP2 install media, 2006",
    status: "stale",
    description:
      "Specifically the star-wipe transition used in approximately 100% of 2007 YouTube AMVs. Microsoft's own servers no longer remember it existed. Neither do we, mostly.",
    votes: 1_100,
  },
  {
    hexId: "0x7710_A3",
    title: "Neopets 'Altador Cup III' Promotional Banner Set",
    lastSeen: "Last seen: Neopets homepage rotation, summer 2009",
    status: "lost",
    description:
      "A full set of animated GIF banners celebrating a fictional sports tournament for fictional creatures. Confirmed deleted during a 2015 asset purge. We grieve appropriately.",
    votes: 860,
  },
  {
    hexId: "0x7710_A4",
    title: "Club Penguin 'Operation: Blackout' Full Cutscene",
    lastSeen: "Last seen: in-game event, October 2008",
    status: "dead",
    description:
      "The complete Herbert P. Bear takeover sequence, including the unskippable dialogue everyone skipped. Disney's lawyers have made their position on this very clear.",
    votes: 9_400,
  },
  {
    hexId: "0x7710_A5",
    title: "Stardoll 'Starplaza' Launch Jingle",
    lastSeen: "Last seen: site intro animation, 2007",
    status: "active",
    description:
      "An eleven-second synth fanfare that played every time the Starplaza loaded. One user swears they have it on a burned CD labeled 'misc 2007.' We are waiting.",
    votes: 530,
  },
  {
    hexId: "0x7710_A6",
    title: "RuneScape Classic 'Wilderness Ditch' Ambient Loop",
    lastSeen: "Last seen: RSC servers, before the 2018 shutdown",
    status: "stale",
    description:
      "A wind-and-crow ambient track that played near the Wilderness border. Replaced silently in a 2003 audio update and never archived. The crows remember. We do not.",
    votes: 2_750,
  },
  {
    hexId: "0x7710_A7",
    title: "MSN Messenger 'Nudge' Sound Variant (Beta Build 6.2)",
    lastSeen: "Last seen: leaked beta installer, late 2005",
    status: "lost",
    description:
      "An unused alternate nudge sound — described by one archivist as 'a sneeze, but louder' — cut before public release. The installer that contained it is now a 404.",
    votes: 410,
  },
  {
    hexId: "0x7710_A8",
    title: "GeoCities 'Under Construction' GIF, Yellow Variant",
    lastSeen: "Last seen: roughly 4 million personal homepages, 1998-2009",
    status: "dead",
    description:
      "Not the orange one. Not the one with the guy digging. The yellow one, with the blinking text. It existed on every third page on the internet and yet a clean copy eludes us entirely.",
    votes: 6_300,
  },
] as const;

type StatusFilter = "ALL" | ChipStatus;

interface StatusFilterOption {
  readonly id: StatusFilter;
  readonly label: string;
}

const STATUS_FILTERS: readonly StatusFilterOption[] = [
  { id: "ALL", label: "ALL_CASES" },
  { id: "active", label: "ACTIVELY_SEARCHED" },
  { id: "stale", label: "COLD_LEADS" },
  { id: "lost", label: "CONFIRMED_LOST" },
  { id: "dead", label: "CONFIRMED_DEAD" },
];

/**
 * Wanted-board grid of lost media cases with client-side status filtering
 * and a "soul" upvote ("I REMEMBER THIS") on each entry.
 */
export function LostMediaBoard() {
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("ALL");

  const filteredEntries = useMemo(() => {
    if (statusFilter === "ALL") return LOST_MEDIA_ENTRIES;
    return LOST_MEDIA_ENTRIES.filter((entry) => entry.status === statusFilter);
  }, [statusFilter]);

  return (
    <div>
      {/* Filter bar */}
      <div className="mb-12 flex flex-wrap gap-2" role="group" aria-label="Filter by case status">
        {STATUS_FILTERS.map((filter) => (
          <button
            key={filter.id}
            type="button"
            onClick={() => setStatusFilter(filter.id)}
            aria-pressed={statusFilter === filter.id ? "true" : "false"}
            className={cn(
              "border px-4 py-2 font-mono text-label-mono uppercase tracking-widest transition-all duration-300 focus-ghost",
              statusFilter === filter.id
                ? "border-ghost-green bg-ghost-green text-void"
                : "border-outline-variant text-on-surface-variant hover:border-ghost-green/40 hover:text-ghost-green",
            )}
          >
            {filter.label}
          </button>
        ))}
      </div>

      {/* Result count */}
      <p className="mb-8 font-mono text-label-mono uppercase tracking-widest text-on-surface-variant opacity-60">
        {filteredEntries.length === 0
          ? "NO_CASES_MATCH_FILTER"
          : `TRACKING ${filteredEntries.length} / ${LOST_MEDIA_ENTRIES.length} CASE${LOST_MEDIA_ENTRIES.length === 1 ? "" : "S"}`}
      </p>

      {/* Cases grid */}
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {filteredEntries.map((entry) => (
          <GlassCard key={entry.hexId} clipCorner className="flex flex-col">
            <div className="mb-4 flex items-start justify-between gap-4">
              <span className="font-mono text-[10px] uppercase tracking-wider text-ghost-green/40">
                CASE_{entry.hexId}
              </span>
              <Chip status={entry.status} />
            </div>
            <h3 className="mb-2 font-display text-headline-md leading-tight text-ghost-green-bright">
              {entry.title}
            </h3>
            <p className="mb-4 font-mono text-[10px] uppercase tracking-wider text-on-surface-variant opacity-60">
              {entry.lastSeen}
            </p>
            <p className="mb-8 flex-1 font-body text-body-md text-on-surface-variant">
              {entry.description}
            </p>
            <div className="flex items-center justify-between border-t border-outline-variant pt-4">
              <span className="font-mono text-[10px] uppercase tracking-wider text-on-surface-variant opacity-60">
                I REMEMBER THIS
              </span>
              <SoulButton count={entry.votes} />
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
