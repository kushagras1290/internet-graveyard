import type { Metadata } from "next";
import { GooglePlusMemorial } from "./GooglePlusMemorial";

export const metadata: Metadata = {
  title: "Google+",
  description:
    "Entry #021-X: Google+ (2011–2019), the Circles-and-Hangouts identity layer nobody asked for — pushed into the void by a 2018 API bug nobody could ignore.",
};

export default function GooglePlusPage() {
  return (
    <section className="px-(--spacing-margin-mobile) pb-(--spacing-section-gap) md:px-(--spacing-margin-desktop)">
      <div className="mx-auto max-w-(--container-max)">
        <GooglePlusMemorial />
      </div>
    </section>
  );
}
