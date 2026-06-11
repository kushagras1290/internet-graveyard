"use client";

import { useMemo, useState } from "react";
import { cn } from "@/lib/cn";
import { MEMORIALS, type MemorialCategory } from "@/lib/memorials";
import { Chip } from "@/components/ui/Chip";
import { RelicCard } from "@/components/ui/RelicCard";
import { SoulButton } from "@/components/ui/SoulButton";
import { TerminalInput } from "@/components/ui/TerminalInput";
import { HeartIcon } from "@/components/ui/icons";

type CategoryFilter = "ALL" | MemorialCategory;

const CATEGORY_FILTERS: readonly CategoryFilter[] = [
  "ALL",
  "SOCIAL",
  "VIDEO",
  "AUDIO",
  "GAMES",
  "MOBILE",
];

const PAGE_SIZE = 6;

/**
 * Interactive archive grid: terminal search, category filters, and a
 * paginated grid of relic cards pulled from the shared MEMORIALS dataset.
 */
export function ArchiveExplorer() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CategoryFilter>("ALL");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const filtered = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return MEMORIALS.filter((memorial) => {
      const matchesCategory = category === "ALL" || memorial.category === category;
      const matchesQuery =
        normalizedQuery.length === 0 ||
        memorial.name.toLowerCase().includes(normalizedQuery) ||
        memorial.epitaph.toLowerCase().includes(normalizedQuery) ||
        memorial.cause.toLowerCase().includes(normalizedQuery);
      return matchesCategory && matchesQuery;
    });
  }, [query, category]);

  const visible = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  const handleCategoryChange = (next: CategoryFilter) => {
    setCategory(next);
    setVisibleCount(PAGE_SIZE);
  };

  const handleQueryChange = (next: string) => {
    setQuery(next);
    setVisibleCount(PAGE_SIZE);
  };

  return (
    <section className="mx-auto max-w-(--container-max) px-(--spacing-margin-mobile) pb-(--spacing-section-gap) md:px-(--spacing-margin-desktop)">
      {/* Search + filters */}
      <div className="mb-16 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <TerminalInput
          value={query}
          onChange={(event) => handleQueryChange(event.target.value)}
          placeholder="SEARCH_FRAGMENTS..."
          className="uppercase placeholder:normal-case"
          containerClassName="w-full max-w-md"
          aria-label="Search the archive"
        />
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          {CATEGORY_FILTERS.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => handleCategoryChange(filter)}
              aria-pressed={category === filter}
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
          : `SHOWING ${visible.length} / ${filtered.length} FRAGMENTS`}
      </p>

      {/* Relic grid */}
      <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((memorial, index) => (
          <RelicCard
            key={memorial.slug}
            hexId={memorial.hexId}
            period={memorial.period}
            title={memorial.name}
            description={memorial.epitaph}
            href={memorial.href}
            transitionDelay={(index % PAGE_SIZE) * 0.1}
          >
            <div className="flex items-center justify-between">
              <span className="border border-ghost-green/20 bg-ghost-green/10 px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-ghost-green">
                {memorial.category}
              </span>
              <Chip status={memorial.status} />
            </div>
            <div className="mt-6 flex items-center justify-between border-t border-outline-variant pt-4">
              <div className="flex items-center gap-2 text-corrupted-red">
                <HeartIcon className="h-4 w-4 fill-corrupted-red/20" />
                <span className="font-mono text-[10px] uppercase tracking-wider">
                  Cause: {memorial.cause}
                </span>
              </div>
              <SoulButton count={memorial.votes} />
            </div>
          </RelicCard>
        ))}
      </div>

      {/* Pagination */}
      {filtered.length > 0 && (
        <div className="mt-24 flex justify-center">
          <button
            type="button"
            onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
            disabled={!hasMore}
            className="group relative overflow-hidden border border-ghost-green px-12 py-4 font-mono text-label-mono uppercase tracking-widest text-ghost-green transition-colors duration-500 focus-ghost disabled:border-outline-variant disabled:text-on-surface-variant disabled:opacity-50"
          >
            <span className="relative z-10 transition-colors duration-500 group-hover:text-void">
              {hasMore ? "FETCH_MORE_DATA" : "ALL_FRAGMENTS_RECOVERED"}
            </span>
            {hasMore && (
              <span className="absolute inset-0 -translate-x-full bg-ghost-green transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0" />
            )}
          </button>
        </div>
      )}
    </section>
  );
}
