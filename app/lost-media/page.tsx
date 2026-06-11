import type { Metadata } from "next";
import { LostMediaBoard } from "./LostMediaBoard";

export const metadata: Metadata = {
  title: "Lost Media Hunt",
  description:
    "A wanted board of deleted videos, removed apps, vanished forum archives, and lost game betas. Help recover what's still missing.",
};

export default function LostMediaPage() {
  return (
    <section className="px-(--spacing-margin-mobile) pb-(--spacing-section-gap) pt-12 md:px-(--spacing-margin-desktop)">
      <div className="mx-auto max-w-(--container-max)">
        <span className="mb-4 block font-mono text-label-mono uppercase tracking-[0.4em] text-ghost-green/60">
          BOUNTY_BOARD: 0x7710
        </span>
        <h1
          className="glitch-text mb-8 max-w-4xl font-display text-headline-lg uppercase leading-[0.95] tracking-tighter text-on-surface md:text-display-lg"
          data-text="LOST MEDIA HUNT"
        >
          Lost Media <em className="text-ghost-green-bright italic">Hunt</em>
        </h1>
        <p className="mb-16 max-w-2xl font-body text-body-lg text-on-surface-variant opacity-80">
          Some files never made it to the afterlife. They&apos;re stuck somewhere between a dead
          server and a forgotten hard drive. Below is everything we know is still out there —
          filter by status, read the case files, and click <span className="text-ghost-green">I REMEMBER THIS</span> if
          you were there.
        </p>
        <LostMediaBoard />
      </div>
    </section>
  );
}
