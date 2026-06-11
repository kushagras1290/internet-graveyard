import type { Metadata } from "next";
import { MobileWebMemorial } from "./MobileWebMemorial";

export const metadata: Metadata = {
  title: "The Mobile Web (WAP Era)",
  description:
    "Entry #058-X: The Mobile Web (1999–2008), the WAP-gateway era of monochrome screens and ringtone portals — wiped out the moment the iPhone shipped a real browser.",
};

export default function MobileWebPage() {
  return (
    <section className="px-(--spacing-margin-mobile) pb-(--spacing-section-gap) md:px-(--spacing-margin-desktop)">
      <div className="mx-auto max-w-(--container-max)">
        <MobileWebMemorial />
      </div>
    </section>
  );
}
