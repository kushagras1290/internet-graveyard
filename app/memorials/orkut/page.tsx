import type { Metadata } from "next";
import { OrkutMemorial } from "./OrkutMemorial";

export const metadata: Metadata = {
  title: "Orkut",
  description:
    "Entry #004-X: Orkut (2004–2014), Google's first social network — beloved in Brazil and India long after Silicon Valley moved on, sunset to make room for Google+.",
};

export default function OrkutPage() {
  return (
    <section className="px-(--spacing-margin-mobile) pb-(--spacing-section-gap) md:px-(--spacing-margin-desktop)">
      <div className="mx-auto max-w-(--container-max)">
        <OrkutMemorial />
      </div>
    </section>
  );
}
