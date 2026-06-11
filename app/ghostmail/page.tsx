import type { Metadata } from "next";
import { GhostMailMemorial } from "./GhostMailMemorial";

export const metadata: Metadata = {
  title: "GhostMail",
  description:
    "Entry #8821-X: GhostMail (2014–2019), the minimalist email client whose Zero-Inbox algorithm deleted messages without asking — until it vanished entirely.",
};

export default function GhostMailPage() {
  return (
    <section className="px-(--spacing-margin-mobile) pb-(--spacing-section-gap) md:px-(--spacing-margin-desktop)">
      <div className="mx-auto max-w-(--container-max)">
        <GhostMailMemorial />
      </div>
    </section>
  );
}
