import type { Metadata } from "next";
import { HardwareExplorer } from "./HardwareExplorer";

export const metadata: Metadata = {
  title: "Hardware Relics",
  description:
    "Devices that died with their software — the iPod Classic, BlackBerry, Palm Pilot, Zune, Flip Camera, Nexus Q, and other hardware orphaned the moment its cloud backend went dark.",
};

export default function HardwareRelicsPage() {
  return (
    <>
      <section className="px-(--spacing-margin-mobile) pb-(--spacing-section-gap) pt-12 md:px-(--spacing-margin-desktop)">
        <div className="mx-auto max-w-(--container-max)">
          <div className="mb-4 flex items-center gap-2 font-mono text-label-mono uppercase tracking-[0.4em] text-ghost-green/60">
            <span>RELICS</span>
            <span className="text-on-surface-variant opacity-40">/</span>
            <span className="text-ghost-green-bright">HARDWARE_NECROPSY</span>
          </div>
          <h1
            className="glitch-text mb-8 max-w-4xl font-display text-headline-lg uppercase leading-[0.95] tracking-tighter text-on-surface md:text-display-lg"
            data-text="HARDWARE RELICS"
          >
            HARDWARE <em className="text-ghost-green-bright italic">RELICS</em>
          </h1>
          <p className="max-w-2xl font-body text-body-lg text-on-surface-variant opacity-80">
            Physical objects, sold for real money, that quietly became paperweights the day a
            server somewhere got decommissioned. The plastic survived. The cloud did not. Below:
            a necropsy of devices whose hardware outlived the software it depended on.
          </p>
        </div>
      </section>
      <HardwareExplorer />
    </>
  );
}
