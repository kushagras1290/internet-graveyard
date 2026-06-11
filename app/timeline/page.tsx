import type { Metadata } from "next";
import { TimelineChronicle } from "./TimelineChronicle";

export const metadata: Metadata = {
  title: "Chronicle of Decay",
  description:
    "A reverse-chronological timeline of internet extinction events — from the social awakening of the mid-2000s to the quick-bite failures of 2020.",
};

export default function TimelinePage() {
  return (
    <>
      <section className="px-(--spacing-margin-mobile) pb-(--spacing-section-gap) pt-12 text-center md:px-(--spacing-margin-desktop)">
        <div className="mx-auto max-w-(--container-max)">
          <h1 className="glitch-text mb-4 font-display text-headline-lg uppercase tracking-tighter text-on-surface md:text-display-lg" data-text="CHRONICLE OF DECAY">
            CHRONICLE OF DECAY
          </h1>
          <p className="font-mono text-label-mono uppercase tracking-[0.4em] text-ghost-green opacity-80">
            System status: Archiving fragmented reality...
          </p>
        </div>
      </section>
      <section className="mx-auto max-w-(--container-max) px-(--spacing-margin-mobile) pb-(--spacing-section-gap) md:px-(--spacing-margin-desktop)">
        <TimelineChronicle />
      </section>
    </>
  );
}
