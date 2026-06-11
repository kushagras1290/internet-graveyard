import type { Metadata } from "next";
import { QuibiMemorial } from "./QuibiMemorial";

export const metadata: Metadata = {
  title: "Quibi",
  description:
    "Entry #042-X: Quibi (2020), $1.75B and A-list talent for \"quick bites\" of premium video — launched into a pandemic where nobody was quick about anything.",
};

export default function QuibiPage() {
  return (
    <section className="px-(--spacing-margin-mobile) pb-(--spacing-section-gap) md:px-(--spacing-margin-desktop)">
      <div className="mx-auto max-w-(--container-max)">
        <QuibiMemorial />
      </div>
    </section>
  );
}
