"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/cn";
import { TerminalInput } from "@/components/ui/TerminalInput";
import { GlassCard } from "@/components/ui/GlassCard";
import { WarningIcon, CheckIcon, LinkIcon } from "@/components/ui/icons";

type FragmentType = "CSS" | "JS" | "IMG" | "TXT" | "JSON" | "HTML";
type RecoveryStatus = "RECONSTRUCTED" | "STILL_CORRUPTED" | "PARTIAL_DATA";

interface Fragment {
  readonly hexId: string;
  readonly type: FragmentType;
  readonly title: string;
  readonly origin: string;
  readonly originHref?: string;
  readonly excerpt: string;
  readonly recovery: number;
  readonly status: RecoveryStatus;
}

const FRAGMENT_TYPE_FILTERS: readonly ("ALL" | FragmentType)[] = [
  "ALL",
  "CSS",
  "JS",
  "IMG",
  "TXT",
  "JSON",
  "HTML",
];

const STATUS_STYLES: Record<RecoveryStatus, { dot: string; text: string; label: string }> = {
  RECONSTRUCTED: { dot: "bg-ghost-green", text: "text-ghost-green", label: "RECONSTRUCTED" },
  STILL_CORRUPTED: {
    dot: "bg-corrupted-red animate-pulse",
    text: "text-corrupted-red",
    label: "STILL_CORRUPTED",
  },
  PARTIAL_DATA: {
    dot: "bg-dead-purple",
    text: "text-dead-purple-bright",
    label: "PARTIAL_DATA",
  },
};

const TYPE_BADGE_STYLES: Record<FragmentType, string> = {
  CSS: "border-ghost-green/20 bg-ghost-green/10 text-ghost-green",
  JS: "border-dead-purple/20 bg-dead-purple/10 text-dead-purple-bright",
  IMG: "border-corrupted-red/20 bg-corrupted-red/10 text-corrupted-red",
  TXT: "border-outline-variant bg-surface-high text-on-surface-variant",
  JSON: "border-ghost-green/20 bg-ghost-green/10 text-ghost-green",
  HTML: "border-dead-purple/20 bg-dead-purple/10 text-dead-purple-bright",
};

const FRAGMENTS: readonly Fragment[] = [
  {
    hexId: "0x9942-A1",
    type: "CSS",
    title: "styles_main_v2.css",
    origin: "geocities.com/~nebula",
    excerpt:
      "/* Restored Fragment */\nbody {\n  background: #000;\n  overflow: hidden;\n}\n.glitch {\n  animation: noise 2s infinite;\n}",
    recovery: 94,
    status: "RECONSTRUCTED",
  },
  {
    hexId: "0x9942-A2",
    type: "JS",
    title: "engine.js",
    origin: "myspace.com/lost_signals",
    originHref: "/memorials/myspace",
    excerpt:
      "function fragment() {\n  return Math.random() > 0.5\n    ? \"alive\"\n    : null; // unreachable\n}\n\n// TODO: fix before launch (2008)",
    recovery: 41,
    status: "STILL_CORRUPTED",
  },
  {
    hexId: "0x9942-A3",
    type: "IMG",
    title: "hero_background_01.png",
    origin: "flashgames2004.net",
    originHref: "/memorials/flash-games",
    excerpt:
      "[BINARY ASSET]\nformat: PNG-8\ndimensions: 1024x768\nintegrity: 99.2%\nthumbnail: [reconstructed]",
    recovery: 99,
    status: "RECONSTRUCTED",
  },
  {
    hexId: "0x9942-A4",
    type: "TXT",
    title: "README.old",
    origin: "internal_server_03",
    excerpt:
      "this build is NOT for production\ndo not deploy on fridays\nask carl about the database thing\n--\n(carl no longer works here)",
    recovery: 67,
    status: "PARTIAL_DATA",
  },
  {
    hexId: "0x9942-A5",
    type: "JSON",
    title: "config.deprecated.json",
    origin: "orkut.com/api/v1",
    originHref: "/memorials/orkut",
    excerpt:
      '{\n  "api_version": "1.0",\n  "endpoint": "https://api.orkut.com",\n  "status": "DECOMMISSIONED",\n  "fallback": null\n}',
    recovery: 88,
    status: "RECONSTRUCTED",
  },
  {
    hexId: "0x9942-A6",
    type: "HTML",
    title: "profile_template.htm",
    origin: "friendster.com/profiles",
    originHref: "/memorials/friendster",
    excerpt:
      "<table border=\"3\" bgcolor=\"#FF00FF\">\n  <tr><td>\n    <marquee>welcome 2 my page!!1</marquee>\n  </td></tr>\n</table>",
    recovery: 76,
    status: "PARTIAL_DATA",
  },
  {
    hexId: "0x9942-A7",
    type: "JS",
    title: "vine_loop_player.js",
    origin: "vine.co/embed",
    originHref: "/memorials/vine",
    excerpt:
      "const loop = video.play();\nvideo.addEventListener('ended', () => {\n  // infinite loop forever\n  video.currentTime = 0;\n  loop(); // throws: video is null\n});",
    recovery: 23,
    status: "STILL_CORRUPTED",
  },
  {
    hexId: "0x9942-A8",
    type: "CSS",
    title: "yikyak_feed.css",
    origin: "yikyak.com/static",
    originHref: "/memorials/yik-yak",
    excerpt:
      "/* anonymous post styling */\n.post--anon {\n  filter: blur(0px);\n  /* moderation queue: EMPTY */\n  /* this was the problem */\n}",
    recovery: 55,
    status: "PARTIAL_DATA",
  },
] as const;

/**
 * Searchable / filterable terminal-style index of recovered fragments.
 * Search matches title, origin, and excerpt content; type filter narrows
 * by fragment file type.
 */
export function FragmentTerminal() {
  const [query, setQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState<"ALL" | FragmentType>("ALL");

  const filtered = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return FRAGMENTS.filter((fragment) => {
      const matchesType = typeFilter === "ALL" || fragment.type === typeFilter;
      const matchesQuery =
        normalizedQuery.length === 0 ||
        fragment.title.toLowerCase().includes(normalizedQuery) ||
        fragment.origin.toLowerCase().includes(normalizedQuery) ||
        fragment.excerpt.toLowerCase().includes(normalizedQuery);
      return matchesType && matchesQuery;
    });
  }, [query, typeFilter]);

  return (
    <section className="mx-auto max-w-(--container-max) px-(--spacing-margin-mobile) pb-(--spacing-section-gap) md:px-(--spacing-margin-desktop)">
      {/* Search + type filters */}
      <div className="mb-16 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <TerminalInput
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="GREP_FRAGMENTS..."
          className="uppercase placeholder:normal-case"
          containerClassName="w-full max-w-md"
          aria-label="Search recovered fragments"
        />
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by fragment type">
          {FRAGMENT_TYPE_FILTERS.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setTypeFilter(filter)}
              aria-pressed={typeFilter === filter ? "true" : "false"}
              className={cn(
                "border px-4 py-2 font-mono text-label-mono uppercase tracking-widest transition-all duration-300 focus-ghost",
                typeFilter === filter
                  ? "border-ghost-green bg-ghost-green text-void"
                  : "border-outline-variant text-on-surface-variant hover:border-ghost-green/40 hover:text-ghost-green",
              )}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {/* Result count */}
      <p className="mb-8 font-mono text-label-mono uppercase tracking-widest text-on-surface-variant opacity-60">
        {filtered.length === 0
          ? "NO_FRAGMENTS_MATCH_QUERY"
          : `SHOWING ${filtered.length} / ${FRAGMENTS.length} FRAGMENTS`}
      </p>

      {/* Fragment grid */}
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((fragment, index) => {
          const status = STATUS_STYLES[fragment.status];
          return (
            <GlassCard
              key={fragment.hexId}
              clipCorner
              className="flex flex-col transition-colors duration-500 hover:border-ghost-green/40"
              style={{ transitionDelay: `${(index % 6) * 50}ms` }}
            >
              <div className="mb-4 flex items-center justify-between">
                <span
                  className={cn(
                    "border px-2 py-1 font-mono text-[10px] uppercase tracking-wider",
                    TYPE_BADGE_STYLES[fragment.type],
                  )}
                >
                  {fragment.type}
                </span>
                <span className="font-mono text-[10px] text-ghost-green/40">ID: {fragment.hexId}</span>
              </div>

              <h3 className="mb-1 font-display text-headline-md text-on-surface">{fragment.title}</h3>

              {fragment.originHref ? (
                <Link
                  href={fragment.originHref}
                  className="mb-4 inline-flex items-center gap-1.5 font-mono text-[11px] italic text-ghost-green/70 transition-colors hover:text-ghost-green-bright focus-ghost"
                >
                  <LinkIcon className="h-3 w-3" />
                  {fragment.origin}
                </Link>
              ) : (
                <span className="mb-4 font-mono text-[11px] italic text-on-surface-variant opacity-60">
                  {fragment.origin}
                </span>
              )}

              <pre className="mb-6 overflow-x-auto border border-outline-variant bg-surface-lowest p-4 font-mono text-[11px] leading-relaxed text-ghost-green">
                <code>{fragment.excerpt}</code>
              </pre>

              <div className="mt-auto flex items-center justify-between border-t border-outline-variant pt-4">
                <div className="flex items-center gap-2">
                  <span className={cn("inline-block h-1.5 w-1.5 rounded-full", status.dot)} />
                  <span className={cn("font-mono text-[10px] uppercase tracking-wider", status.text)}>
                    {status.label}
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  {fragment.recovery >= 80 ? (
                    <CheckIcon className="h-3.5 w-3.5 text-ghost-green" />
                  ) : (
                    <WarningIcon className="h-3.5 w-3.5 text-corrupted-red" />
                  )}
                  <span className="font-mono text-[10px] uppercase tracking-wider text-on-surface-variant">
                    RECOVERY: {fragment.recovery}%
                  </span>
                </div>
              </div>
            </GlassCard>
          );
        })}
      </div>
    </section>
  );
}
