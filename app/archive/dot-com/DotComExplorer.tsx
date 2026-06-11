"use client";

import { useMemo, useState } from "react";
import { cn } from "@/lib/cn";
import { RelicCard } from "@/components/ui/RelicCard";
import { Chip } from "@/components/ui/Chip";
import { HeartIcon } from "@/components/ui/icons";

type DotComCategory = "E-COMMERCE" | "PORTAL" | "SEARCH" | "FILE_SHARING" | "MEDIA";

type CategoryFilter = "ALL" | DotComCategory;

interface DotComRelic {
  readonly hexId: string;
  readonly name: string;
  readonly period: string;
  readonly category: DotComCategory;
  readonly cause: string;
  readonly epitaph: string;
}

const CATEGORY_FILTERS: readonly CategoryFilter[] = [
  "ALL",
  "E-COMMERCE",
  "PORTAL",
  "SEARCH",
  "FILE_SHARING",
  "MEDIA",
];

const DOT_COM_RELICS: readonly DotComRelic[] = [
  {
    hexId: "0x1995_PETS",
    name: "Pets.com",
    period: "1998 — 2000",
    category: "E-COMMERCE",
    cause: "BURN_RATE_EXCEEDED_REVENUE",
    epitaph:
      "A sock puppet with a Super Bowl ad budget and a shipping model that lost money on every bag of dog food. The puppet outlived the company by two decades of cultural memory.",
  },
  {
    hexId: "0x1996_WBVN",
    name: "Webvan",
    period: "1996 — 2001",
    category: "E-COMMERCE",
    cause: "INFRASTRUCTURE_OVERBUILD",
    epitaph:
      "Raised $800M to build automated grocery warehouses across America before anyone had confirmed Americans wanted automated grocery warehouses. They had not.",
  },
  {
    hexId: "0x1998_BOOC",
    name: "Boo.com",
    period: "1998 — 2000",
    category: "E-COMMERCE",
    cause: "OVERENGINEERED_FRONTEND",
    epitaph:
      "A fashion retailer that spent $135M building a 3D Flash storefront so heavy it crashed every browser of its era. Sold clothes to people whose computers had already given up.",
  },
  {
    hexId: "0x1994_GEOC",
    name: "GeoCities",
    period: "1994 — 2009",
    category: "PORTAL",
    cause: "ACQUISITION_NEGLECT",
    epitaph:
      "Millions of free homepages organized into themed 'neighborhoods,' each one a monument to autoplay MIDI files and animated construction GIFs. Yahoo bought it, then quietly deleted the whole city.",
  },
  {
    hexId: "0x1999_NPST",
    name: "Napster",
    period: "1999 — 2001",
    category: "FILE_SHARING",
    cause: "LITIGATION",
    epitaph:
      "Reinvented how a generation acquired music, then got sued into oblivion by the entire recording industry simultaneously. The cat logo survived; the company did not.",
  },
  {
    hexId: "0x1995_ALTA",
    name: "AltaVista",
    period: "1995 — 2001",
    category: "SEARCH",
    cause: "ACQUISITION_REDESIGN",
    epitaph:
      "The fastest, most powerful search engine on Earth — for about four years. Bounced between owners, rebranded as a portal, and was quietly out-searched by a Stanford research project.",
  },
  {
    hexId: "0x1996_ASKJ",
    name: "Ask Jeeves",
    period: "1996 — 2001",
    category: "SEARCH",
    cause: "PIVOT_FAILURE",
    epitaph:
      "A butler in a top hat promised to answer your questions in plain English. The natural-language gimmick aged faster than the suit, and the butler was retired before the decade ended.",
  },
  {
    hexId: "0x1999_POIN",
    name: "Pseudo.com",
    period: "1993 — 2000",
    category: "MEDIA",
    cause: "FUNDING_DRIED_UP",
    epitaph:
      "An early internet TV network broadcasting live video before broadband existed to watch it. $30M and dozens of in-house channels, gone the moment the venture money noticed dial-up still existed.",
  },
] as const;

/**
 * Filterable grid of fabricated dot-com bust era relics. All entries link to
 * the main Tombstone Archive — this page is a thematic slice, not a separate
 * detail-page system.
 */
export function DotComExplorer() {
  const [category, setCategory] = useState<CategoryFilter>("ALL");

  const filtered = useMemo(() => {
    if (category === "ALL") return DOT_COM_RELICS;
    return DOT_COM_RELICS.filter((relic) => relic.category === category);
  }, [category]);

  return (
    <section className="mx-auto max-w-(--container-max) px-(--spacing-margin-mobile) pb-(--spacing-section-gap) md:px-(--spacing-margin-desktop)">
      {/* Category filters */}
      <div className="mb-16 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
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

      {/* Result count */}
      <p className="mb-8 font-mono text-label-mono uppercase tracking-widest text-on-surface-variant opacity-60">
        {filtered.length === 0
          ? "NO_RELICS_FOUND"
          : `SHOWING ${filtered.length} / ${DOT_COM_RELICS.length} RELICS`}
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
            href="/archive"
            transitionDelay={(index % 6) * 0.1}
          >
            <div className="flex items-center justify-between">
              <span className="border border-ghost-green/20 bg-ghost-green/10 px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-ghost-green">
                {relic.category}
              </span>
              <Chip status="dead" />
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
