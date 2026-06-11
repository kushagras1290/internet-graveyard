import type { Metadata } from "next";
import { ObituaryRitual } from "./ObituaryRitual";

export const metadata: Metadata = {
  title: "Obituary Ritual",
  description:
    "Transcribe the final moments of a fallen platform. Enter its name, lifespan, and cause of death to summon a tone-specific epitaph.",
};

export default function ObituaryGeneratorPage() {
  return (
    <section className="px-(--spacing-margin-mobile) pb-(--spacing-section-gap) pt-12 md:px-(--spacing-margin-desktop)">
      <ObituaryRitual />
    </section>
  );
}
