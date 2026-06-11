import type { Metadata } from "next";
import { TributeWall } from "./TributeWall";

export const metadata: Metadata = {
  title: "Community Tributes",
  description:
    "A wall of user-submitted tributes to the platforms the internet has lost. Light a candle, leave a message, and pay your respects.",
};

export default function CommunityTributesPage() {
  return (
    <section className="px-(--spacing-margin-mobile) pb-(--spacing-section-gap) pt-12 md:px-(--spacing-margin-desktop)">
      <div className="mx-auto max-w-(--container-max)">
        <span className="mb-4 block font-mono text-label-mono uppercase tracking-[0.4em] text-ghost-green/60">
          MEMORIAL_WALL: 0x5520
        </span>
        <h1
          className="glitch-text mb-8 max-w-4xl font-display text-headline-lg uppercase leading-[0.95] tracking-tighter text-on-surface md:text-display-lg"
          data-text="COMMUNITY TRIBUTES"
        >
          Community <em className="text-ghost-green-bright italic">Tributes</em>
        </h1>
        <p className="mb-16 max-w-2xl font-body text-body-lg text-on-surface-variant opacity-80">
          Every dead platform left someone behind. This wall holds their messages — the
          eulogies, the inside jokes, the things only the people who were there will
          understand. Add your own below.
        </p>
        <TributeWall />
      </div>
    </section>
  );
}
