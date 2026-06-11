import type { Metadata } from "next";
import { ChamberOfShadows } from "./ChamberOfShadows";

export const metadata: Metadata = {
  title: "Chamber of Shadows",
  description:
    "RESTRICTED_SECTOR // CLEARANCE_REQUIRED — a deep archive of sealed relics, classified data, and orphaned databases pending declassification.",
};

export default function ChamberOfShadowsPage() {
  return (
    <section className="px-(--spacing-margin-mobile) pb-(--spacing-section-gap) pt-12 md:px-(--spacing-margin-desktop)">
      <div className="mx-auto max-w-(--container-max)">
        <ChamberOfShadows />
      </div>
    </section>
  );
}
