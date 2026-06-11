import type { Metadata } from "next";
import { FlashGamesMemorial } from "./FlashGamesMemorial";

export const metadata: Metadata = {
  title: "Flash Games",
  description:
    "Entry #053-X: Flash Games (1996–2020), the browser-native arcade that defined a generation — switched off the moment Adobe declared Flash Player obsolete.",
};

export default function FlashGamesPage() {
  return (
    <section className="px-(--spacing-margin-mobile) pb-(--spacing-section-gap) md:px-(--spacing-margin-desktop)">
      <div className="mx-auto max-w-(--container-max)">
        <FlashGamesMemorial />
      </div>
    </section>
  );
}
