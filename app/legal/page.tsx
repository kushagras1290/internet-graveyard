import type { Metadata } from "next";
import { LegalArchiveTabs } from "./LegalArchiveTabs";

export const metadata: Metadata = {
  title: "Legal Archive",
  description:
    "Terms of Service, Privacy Policy, and Cookie Manifest for the Internet Graveyard archive.",
};

export default function LegalPage() {
  return (
    <section className="px-(--spacing-margin-mobile) pb-(--spacing-section-gap) pt-12 md:px-(--spacing-margin-desktop)">
      <div className="mx-auto max-w-(--container-max)">
        {/* Hero */}
        <span className="mb-4 block font-mono text-label-mono uppercase tracking-[0.4em] text-ghost-green/60">
          FRAGMENT_ID: 0xLEGAL
        </span>
        <h1 className="mb-8 max-w-4xl font-display text-headline-lg uppercase leading-[0.95] tracking-tighter text-on-surface md:text-display-lg">
          Legal Archive <span className="text-corrupted-red">{"// Classified: Public"}</span>
        </h1>
        <p className="mb-16 max-w-2xl font-body text-body-lg text-on-surface-variant opacity-80">
          The legal framework governing post-mortem data, phantom assets, and the jurisdictional
          boundaries of the Internet Graveyard. Read carefully &mdash; some of it is binding,
          some of it is a joke, and some of it is both.
        </p>

        <LegalArchiveTabs />
      </div>
    </section>
  );
}
