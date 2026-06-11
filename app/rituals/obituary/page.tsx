import type { Metadata } from "next";
import { ObituaryRitual } from "./ObituaryRitual";

export const metadata: Metadata = {
  title: "Obituary Ritual",
  description:
    "A ceremonial digital funeral ritual: choose a fallen platform, walk through Acknowledge, Release, and Remember, and light a candle for the dead.",
};

export default function ObituaryRitualPage() {
  return (
    <section className="px-(--spacing-margin-mobile) pb-(--spacing-section-gap) pt-12 md:px-(--spacing-margin-desktop)">
      <div className="mx-auto max-w-(--container-max)">
        <ObituaryRitual />
      </div>
    </section>
  );
}
