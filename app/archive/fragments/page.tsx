import type { Metadata } from "next";
import { FragmentTerminal } from "./FragmentTerminal";

export const metadata: Metadata = {
  title: "Fragment Index",
  description:
    "Recovered code and asset fragments salvaged from servers that no longer answer — corrupted CSS, orphaned configs, and partially reconstructed assets.",
};

export default function FragmentsPage() {
  return (
    <>
      <section className="px-(--spacing-margin-mobile) pb-(--spacing-section-gap) pt-12 md:px-(--spacing-margin-desktop)">
        <div className="mx-auto max-w-(--container-max)">
          <span className="mb-4 block font-mono text-label-mono uppercase tracking-[0.4em] text-ghost-green/60">
            FRAGMENT_ID: 0x9942-IDX
          </span>
          <h1
            className="glitch-text mb-8 max-w-4xl font-display text-headline-lg uppercase leading-[0.95] tracking-tighter text-on-surface md:text-display-lg"
            data-text="FRAGMENT INDEX"
          >
            FRAGMENT <em className="text-ghost-green-bright italic">INDEX</em>
          </h1>
          <p className="max-w-2xl font-body text-body-lg text-on-surface-variant opacity-80">
            System log of recovered digital debris. Each entry below is a shard scraped from a
            decaying server — corrupted stylesheets, orphaned configuration files, broken image
            references, and salvaged scripts. Recovery percentages indicate how much of the
            original byte stream survived the transfer.
          </p>
        </div>
      </section>
      <FragmentTerminal />
    </>
  );
}
