import type { Metadata } from "next";
import { VineMemorial } from "./VineMemorial";

export const metadata: Metadata = {
  title: "Vine",
  description:
    "Entry #017-X: Vine (2013–2017), the six-second loop factory that defined a generation of comedy — acquired by Twitter, starved of investment, and shut down while its creators moved on.",
};

export default function VinePage() {
  return (
    <section className="px-(--spacing-margin-mobile) pb-(--spacing-section-gap) md:px-(--spacing-margin-desktop)">
      <div className="mx-auto max-w-(--container-max)">
        <VineMemorial />
      </div>
    </section>
  );
}
