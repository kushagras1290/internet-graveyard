import type { Metadata } from "next";
import { MeerkatMemorial } from "./MeerkatMemorial";

export const metadata: Metadata = {
  title: "Meerkat",
  description:
    "Entry #031-X: Meerkat (2015–2016), the SXSW darling that invented mobile live-streaming hype and lost the war to Periscope within a single product cycle.",
};

export default function MeerkatPage() {
  return (
    <section className="px-(--spacing-margin-mobile) pb-(--spacing-section-gap) md:px-(--spacing-margin-desktop)">
      <div className="mx-auto max-w-(--container-max)">
        <MeerkatMemorial />
      </div>
    </section>
  );
}
