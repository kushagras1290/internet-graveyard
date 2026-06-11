import type { Metadata } from "next";
import Link from "next/link";
import { GlassCard } from "@/components/ui/GlassCard";

export const metadata: Metadata = {
  title: "Salvage Map",
  description:
    "A stylized map of the graveyard's regions and zones — recoverable digital ruins, charted and ready for excavation.",
};

interface SalvageZone {
  readonly id: string;
  readonly name: string;
  readonly coordinates: string;
  readonly description: string;
  readonly href: string;
}

const SALVAGE_ZONES: readonly SalvageZone[] = [
  {
    id: "0x01",
    name: "SOCIAL_DISTRICT",
    coordinates: "0xA4F2 : 0x10C8",
    description:
      "Dense ruins of profile pages, friend lists, and Top 8 rankings. Survey teams report heavy nostalgia radiation.",
    href: "/archive/web2",
  },
  {
    id: "0x02",
    name: "VIDEO_QUARTER",
    coordinates: "0xB718 : 0x2E91",
    description:
      "Six-second loops and abandoned upload queues. Watch for buffering ghosts near the old encoding plants.",
    href: "/memorials/vine",
  },
  {
    id: "0x03",
    name: "GAMES_WASTELAND",
    coordinates: "0xC203 : 0x4A6D",
    description:
      "An endless plain of unplayable .swf files and high-score tables nobody can ever beat again.",
    href: "/memorials/flash-games",
  },
  {
    id: "0x04",
    name: "MOBILE_RUINS",
    coordinates: "0xD955 : 0x0F37",
    description:
      "Crumbling WAP gateways and ringtone storefronts. The signal here is permanently stuck at one bar.",
    href: "/memorials/mobile-web",
  },
  {
    id: "0x05",
    name: "AUDIO_CATACOMBS",
    coordinates: "0xE1A0 : 0x3B52",
    description:
      "Underground chambers of streaming rooms and DJ avatars, silenced by licensing fees long ago.",
    href: "/memorials/turntable-fm",
  },
  {
    id: "0x06",
    name: "SAAS_VOID",
    coordinates: "0xF640 : 0x5C19",
    description:
      "A featureless expanse where pivot decks and roadmap slides drift in zero gravity. Bring your own light source.",
    href: "/chaos",
  },
  {
    id: "0x07",
    name: "DOT-COM_RUBBLE",
    coordinates: "0x0A88 : 0x6D74",
    description:
      "The oldest stratum. Splash pages, hit counters, and animated construction GIFs preserved in remarkable detail.",
    href: "/archive/dot-com",
  },
  {
    id: "0x08",
    name: "FULL_ARCHIVE_GRID",
    coordinates: "0x0000 : 0x0000",
    description:
      "The master index. Every charted ruin, cross-referenced and searchable from a single excavation site.",
    href: "/archive",
  },
];

export default function SalvageMapPage() {
  return (
    <section className="px-(--spacing-margin-mobile) pb-(--spacing-section-gap) pt-12 md:px-(--spacing-margin-desktop)">
      <div className="mx-auto max-w-(--container-max)">
        <span className="mb-4 block font-mono text-label-mono uppercase tracking-[0.4em] text-ghost-green/60">
          CHART_ID: 0x3301
        </span>
        <h1
          className="glitch-text mb-8 max-w-4xl font-display text-headline-lg uppercase leading-[0.95] tracking-tighter text-on-surface md:text-display-lg"
          data-text="SALVAGE MAP"
        >
          Salvage <em className="text-ghost-green-bright italic">Map</em>
        </h1>
        <p className="mb-16 max-w-2xl font-body text-body-lg text-on-surface-variant opacity-80">
          The graveyard is bigger than any single tombstone. Below is a charted survey of its
          major regions — each one a cluster of ruins worth excavating. Select a zone to begin
          your descent.
        </p>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {SALVAGE_ZONES.map((zone) => (
            <Link key={zone.id} href={zone.href} className="block focus-ghost">
              <GlassCard
                clipCorner
                className="group h-full transition-all duration-500 hover:border-ghost-green/40 hover:glow-green"
              >
                <div className="mb-6 flex items-start justify-between gap-4">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-ghost-green/40">
                    ZONE_{zone.id}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-on-surface-variant opacity-60">
                    {zone.coordinates}
                  </span>
                </div>
                <h3 className="mb-4 font-display text-headline-md text-ghost-green-bright transition-colors duration-300 group-hover:text-ghost-green">
                  {zone.name}
                </h3>
                <p className="font-body text-body-md text-on-surface-variant">
                  {zone.description}
                </p>
                <div className="mt-8 flex items-center justify-between border-t border-outline-variant pt-4">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-on-surface-variant opacity-60">
                    EXCAVATE_SITE
                  </span>
                  <span className="font-mono text-ghost-green transition-transform duration-300 group-hover:translate-x-1">
                    {"->"}
                  </span>
                </div>
              </GlassCard>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
