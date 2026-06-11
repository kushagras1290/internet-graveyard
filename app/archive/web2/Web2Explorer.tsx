"use client";

import { useMemo, useState } from "react";
import { cn } from "@/lib/cn";
import { RelicCard } from "@/components/ui/RelicCard";
import { Chip, type ChipStatus } from "@/components/ui/Chip";
import { TerminalInput } from "@/components/ui/TerminalInput";
import { HeartIcon } from "@/components/ui/icons";

type Web2Category = "SOCIAL" | "BOOKMARKING" | "BLOGGING" | "LOCATION" | "RSS";

type CategoryFilter = "ALL" | Web2Category;

interface Web2Relic {
  readonly hexId: string;
  readonly name: string;
  readonly period: string;
  readonly category: Web2Category;
  readonly cause: string;
  readonly epitaph: string;
  readonly status: ChipStatus;
  readonly href: string;
}

const CATEGORY_FILTERS: readonly CategoryFilter[] = [
  "ALL",
  "SOCIAL",
  "BOOKMARKING",
  "BLOGGING",
  "LOCATION",
  "RSS",
];

const WEB2_RELICS: readonly Web2Relic[] = [
  {
    hexId: "0x2004_DIGG",
    name: "Digg",
    period: "2004 — 2012",
    category: "SOCIAL",
    cause: "REDESIGN_BACKLASH",
    epitaph:
      "The original front page of the internet. One catastrophic redesign in 2010 sent its entire user base sprinting to a small link-aggregator called Reddit, never to return.",
    status: "stale",
    href: "/archive",
  },
  {
    hexId: "0x2003_DELI",
    name: "Delicious",
    period: "2003 — 2017",
    category: "BOOKMARKING",
    cause: "ACQUISITION_NEGLECT",
    epitaph:
      "Taught the entire internet how to tag things, then spent a decade being passed between corporate owners like a chore nobody wanted. The bookmarks outlived the bookmarking.",
    status: "lost",
    href: "/archive",
  },
  {
    hexId: "0x2007_STMB",
    name: "StumbleUpon",
    period: "2002 — 2018",
    category: "BOOKMARKING",
    cause: "PIVOT_FAILURE",
    epitaph:
      "A toolbar button that delivered pure serendipity — one click, one random gem of the early web. Rebranded as Mix, optimized into a content-recommendation engine, and lost the magic entirely.",
    status: "dead",
    href: "/archive",
  },
  {
    hexId: "0x2010_PATH",
    name: "Path",
    period: "2010 — 2018",
    category: "SOCIAL",
    cause: "LOW_ADOPTION",
    epitaph:
      "A social network capped at 50 friends, built on the premise that intimacy was the next big platform feature. The cap held. The user base did not.",
    status: "lost",
    href: "/memorials/orkut",
  },
  {
    hexId: "0x2009_4SQR",
    name: "Foursquare (Badge Era)",
    period: "2009 — 2014",
    category: "LOCATION",
    cause: "GAMIFICATION_FATIGUE",
    epitaph:
      "Mayorships, badges, and the dopamine hit of checking into a Starbucks. Split itself into two apps, lost the game layer, and the entire concept of 'checking in' quietly vanished with it.",
    status: "stale",
    href: "/archive",
  },
  {
    hexId: "0x2007_TMBL",
    name: "Tumblr (Yahoo Era)",
    period: "2013 — 2019",
    category: "BLOGGING",
    cause: "ACQUISITION_REDESIGN",
    epitaph:
      "Yahoo paid $1.1B for a thriving microblog-and-fandom ecosystem, then watched it implode under a content ban that erased years of community archives overnight.",
    status: "lost",
    href: "/memorials/myspace",
  },
  {
    hexId: "0x2008_PSTR",
    name: "Posterous",
    period: "2008 — 2013",
    category: "BLOGGING",
    cause: "ACQUISITION_SHUTDOWN",
    epitaph:
      "Email-to-blog publishing so simple it felt like cheating. Twitter acquired it for the team, kept the lights on for a year out of politeness, then turned them off.",
    status: "dead",
    href: "/archive",
  },
  {
    hexId: "0x2005_GRDR",
    name: "Google Reader",
    period: "2005 — 2013",
    category: "RSS",
    cause: "SHUTDOWN_BY_OWNER",
    epitaph:
      "The last great RSS reader, killed at the peak of its usefulness to make room for Google+. An entire generation of news junkies never fully forgave the company.",
    status: "dead",
    href: "/memorials/google-plus",
  },
] as const;

/**
 * Filterable, searchable grid of fabricated Web 2.0 era relics. Mirrors the
 * search + filter UX from the main Tombstone Archive, scoped to the
 * 2005-2015 social media boom.
 */
export function Web2Explorer() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CategoryFilter>("ALL");

  const filtered = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return WEB2_RELICS.filter((relic) => {
      const matchesCategory = category === "ALL" || relic.category === category;
      const matchesQuery =
        normalizedQuery.length === 0 ||
        relic.name.toLowerCase().includes(normalizedQuery) ||
        relic.epitaph.toLowerCase().includes(normalizedQuery) ||
        relic.cause.toLowerCase().includes(normalizedQuery);
      return matchesCategory && matchesQuery;
    });
  }, [query, category]);

  return (
    <section className="mx-auto max-w-(--container-max) px-(--spacing-margin-mobile) pb-(--spacing-section-gap) md:px-(--spacing-margin-desktop)">
      {/* Search + filters */}
      <div className="mb-16 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <TerminalInput
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="SEARCH_FRAGMENTS..."
          className="uppercase placeholder:normal-case"
          containerClassName="w-full max-w-md"
          aria-label="Search the Web 2.0 archive"
        />
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          {CATEGORY_FILTERS.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setCategory(filter)}
              aria-pressed={category === filter ? "true" : "false"}
              className={cn(
                "border px-4 py-2 font-mono text-label-mono uppercase tracking-widest transition-all duration-300 focus-ghost",
                category === filter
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
          ? "NO_FRAGMENTS_FOUND"
          : `SHOWING ${filtered.length} / ${WEB2_RELICS.length} FRAGMENTS`}
      </p>

      {/* Relic grid */}
      <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((relic, index) => (
          <RelicCard
            key={relic.hexId}
            hexId={relic.hexId}
            period={relic.period}
            title={relic.name}
            description={relic.epitaph}
            href={relic.href}
            transitionDelay={(index % 6) * 0.1}
          >
            <div className="flex items-center justify-between">
              <span className="border border-ghost-green/20 bg-ghost-green/10 px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-ghost-green">
                {relic.category}
              </span>
              <Chip status={relic.status} />
            </div>
            <div className="mt-6 flex items-center gap-2 border-t border-outline-variant pt-4 text-corrupted-red">
              <HeartIcon className="h-4 w-4 fill-corrupted-red/20" />
              <span className="font-mono text-[10px] uppercase tracking-wider">
                Cause: {relic.cause}
              </span>
            </div>
          </RelicCard>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="border border-outline-variant bg-surface/40 p-12 text-center">
          <p className="font-mono text-label-mono uppercase tracking-widest text-on-surface-variant opacity-60">
            NO_MATCHING_FRAGMENTS — adjust your search or category filter.
          </p>
        </div>
      )}

      {/* View all CTA */}
      <div className="mt-24 flex justify-center">
        <a
          href="/archive"
          className="group relative overflow-hidden border border-ghost-green px-12 py-4 font-mono text-label-mono uppercase tracking-widest text-ghost-green transition-colors duration-500 focus-ghost"
        >
          <span className="relative z-10 transition-colors duration-500 group-hover:text-void">
            VIEW_FULL_ARCHIVE
          </span>
          <span className="absolute inset-0 -translate-x-full bg-ghost-green transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0" />
        </a>
      </div>
    </section>
  );
}
