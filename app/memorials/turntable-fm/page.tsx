import type { Metadata } from "next";
import { TurntableFmMemorial } from "./TurntableFmMemorial";

export const metadata: Metadata = {
  title: "Turntable.fm",
  description:
    "Entry #047-X: Turntable.fm (2011–2013), the DJ-avatar listening room that let strangers spin real records together — until music-licensing fees silenced the booth for good.",
};

export default function TurntableFmPage() {
  return (
    <section className="px-(--spacing-margin-mobile) pb-(--spacing-section-gap) md:px-(--spacing-margin-desktop)">
      <div className="mx-auto max-w-(--container-max)">
        <TurntableFmMemorial />
      </div>
    </section>
  );
}
