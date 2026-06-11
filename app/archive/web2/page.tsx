import type { Metadata } from "next";
import { Web2Explorer } from "./Web2Explorer";

export const metadata: Metadata = {
  title: "Web 2.0 Archive",
  description:
    "Relics of the 2005-2015 social media boom — Digg, Delicious, StumbleUpon, Path, Foursquare, Posterous, and the other platforms that turned the web social before quietly turning it off.",
};

export default function Web2ArchivePage() {
  return (
    <>
      <section className="px-(--spacing-margin-mobile) pb-(--spacing-section-gap) pt-12 md:px-(--spacing-margin-desktop)">
        <div className="mx-auto max-w-(--container-max)">
          <div className="mb-4 flex items-center gap-2 font-mono text-label-mono uppercase tracking-[0.4em] text-ghost-green/60">
            <span>ARCHIVE</span>
            <span className="text-on-surface-variant opacity-40">/</span>
            <span className="text-ghost-green-bright">WEB_2.0_ERA (2005-2015)</span>
          </div>
          <h1
            className="glitch-text mb-8 max-w-4xl font-display text-headline-lg uppercase leading-[0.95] tracking-tighter text-on-surface md:text-display-lg"
            data-text="WEB 2.0 ARCHIVE"
          >
            WEB 2.0 <em className="text-ghost-green-bright italic">ARCHIVE</em>
          </h1>
          <p className="max-w-2xl font-body text-body-lg text-on-surface-variant opacity-80">
            The social explosion: badges, upvotes, RSS feeds, and a thousand startups convinced that
            &ldquo;social&rdquo; plus any noun was a business model. Every entry below shipped a beta
            tag, found an audience, and was acquired, redesigned, or simply forgotten into silence.
          </p>
        </div>
      </section>
      <Web2Explorer />
    </>
  );
}
