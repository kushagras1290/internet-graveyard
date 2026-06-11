import type { Metadata } from "next";
import { YikYakMemorial } from "./YikYakMemorial";

export const metadata: Metadata = {
  title: "Yik Yak",
  description:
    "Entry #026-X: Yik Yak (2013–2017), the anonymous hyperlocal feed that turned campuses into echo chambers — ended by bullying scandals and a failed pivot to real names.",
};

export default function YikYakPage() {
  return (
    <section className="px-(--spacing-margin-mobile) pb-(--spacing-section-gap) md:px-(--spacing-margin-desktop)">
      <div className="mx-auto max-w-(--container-max)">
        <YikYakMemorial />
      </div>
    </section>
  );
}
