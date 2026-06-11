import type { Metadata } from "next";
import { ArchiveExplorer } from "./ArchiveExplorer";

export const metadata: Metadata = {
  title: "Tombstone Archive",
  description:
    "Browse the full Tombstone Archive of dead platforms, defunct apps, and abandoned digital relics preserved by NEKROPOLIS.SYS.",
};

export default function ArchivePage() {
  return (
    <>
      <section className="px-(--spacing-margin-mobile) pb-(--spacing-section-gap) pt-12 md:px-(--spacing-margin-desktop)">
        <div className="mx-auto max-w-(--container-max)">
          <span className="mb-4 block font-mono text-label-mono uppercase tracking-[0.4em] text-ghost-green/60">
            FRAGMENT_ID: 0x9942
          </span>
          <h1 className="mb-8 max-w-4xl font-display text-headline-lg uppercase leading-[0.95] tracking-tighter text-on-surface md:text-display-lg">
            The Internet <em className="text-ghost-green-bright italic">Graveyard</em>
          </h1>
          <p className="max-w-2xl font-body text-body-lg text-on-surface-variant opacity-80">
            Every entry below is a fragment of code recovered from a server that no longer answers.
            Search the archive, filter by category, and pay your respects to the platforms that
            shaped — and were forgotten by — the internet.
          </p>
        </div>
      </section>
      <ArchiveExplorer />
    </>
  );
}
