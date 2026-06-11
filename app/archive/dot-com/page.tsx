import type { Metadata } from "next";
import { DotComExplorer } from "./DotComExplorer";

export const metadata: Metadata = {
  title: "Dot-Com Archive",
  description:
    "Relics of the 1995-2001 dot-com boom and bust — Pets.com, Webvan, Boo.com, GeoCities, and the other venture-funded dreams that burned through cash and went dark.",
};

export default function DotComArchivePage() {
  return (
    <>
      <section className="px-(--spacing-margin-mobile) pb-(--spacing-section-gap) pt-12 md:px-(--spacing-margin-desktop)">
        <div className="mx-auto max-w-(--container-max)">
          <div className="mb-4 flex items-center gap-2 font-mono text-label-mono uppercase tracking-[0.4em] text-ghost-green/60">
            <span>ARCHIVE</span>
            <span className="text-on-surface-variant opacity-40">/</span>
            <span className="text-ghost-green-bright">DOT_COM_ERA (1995-2001)</span>
          </div>
          <h1
            className="glitch-text mb-8 max-w-4xl font-display text-headline-lg uppercase leading-[0.95] tracking-tighter text-on-surface md:text-display-lg"
            data-text="DOT-COM ARCHIVE"
          >
            DOT-COM <em className="text-ghost-green-bright italic">ARCHIVE</em>
          </h1>
          <p className="max-w-2xl font-body text-body-lg text-on-surface-variant opacity-80">
            A digital sepulcher for the venture-funded dreams of the late nineties. Sock puppets,
            Super Bowl ads, and burn rates that made the laws of physics look optimistic. Every
            entry below ran out of runway before it ran out of ambition.
          </p>
        </div>
      </section>
      <DotComExplorer />
    </>
  );
}
