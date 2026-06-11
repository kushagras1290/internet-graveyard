import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { RelicCard } from "@/components/ui/RelicCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SoulButton } from "@/components/ui/SoulButton";
import { TerminalInput } from "@/components/ui/TerminalInput";
import { ArrowDownIcon } from "@/components/ui/icons";
import { ShaderBackground } from "@/components/effects/ShaderBackground";

export const metadata: Metadata = {
  title: "The Internet Graveyard | A Memorial for Dead Platforms",
  description:
    "A resting place for dead apps, abandoned platforms, and digital ghosts. Explore the archive, write an obituary, and bury your own platform.",
};

interface RecentDeparture {
  readonly hexId: string;
  readonly period: string;
  readonly title: string;
  readonly description: string;
  readonly tags: readonly { label: string; status: "active" | "dead" | "stale" | "lost" }[];
  readonly votes: number;
  readonly href?: string;
}

const RECENT_DEPARTURES: readonly RecentDeparture[] = [
  {
    hexId: "0x442_GMAIL",
    period: "2014 — 2019",
    title: "GhostMail",
    description:
      '"Killed by inbox overload and investor silence. The ghosts of unread messages still echo in the cache."',
    tags: [
      { label: "STALE", status: "stale" },
      { label: "DEAD", status: "dead" },
    ],
    votes: 4200,
    href: "/ghostmail",
  },
  {
    hexId: "0x981_404S",
    period: "2012 — 2016",
    title: "404 Social",
    description:
      '"Nobody could find their friends, including the backend. A network of shadows searching for a server."',
    tags: [
      { label: "LOST", status: "lost" },
      { label: "DEAD", status: "dead" },
    ],
    votes: 8100,
  },
  {
    hexId: "0x773_PFARM",
    period: "2009 — 2015",
    title: "PixelFarm",
    description:
      '"Flash died and took the crops with it. Infinite virtual acres left to the rot of bit-decay."',
    tags: [
      { label: "PXL", status: "stale" },
      { label: "DEAD", status: "dead" },
    ],
    votes: 2_500_000,
    href: "/memorials/flash-games",
  },
];

export default function Home() {
  return (
    <>
      <ShaderBackground className="opacity-40" />

      {/* Hero */}
      <section className="flex min-h-screen flex-col items-center justify-center px-(--spacing-margin-mobile) text-center md:px-(--spacing-margin-desktop)">
        <div className="max-w-5xl space-y-8">
          <span className="block font-mono text-label-mono uppercase tracking-[0.4em] text-ghost-green opacity-60">
            ESTABLISHED 1983 — &infin;
          </span>
          <h1 className="flicker-text font-display text-headline-lg uppercase leading-[0.9] tracking-tighter text-ghost-green md:text-display-lg">
            THE INTERNET
            <br /> GRAVEYARD
          </h1>
          <p className="mx-auto max-w-2xl font-body text-body-lg text-on-surface-variant opacity-80">
            A resting place for dead apps, abandoned platforms, and digital ghosts.
            We preserve the fragments of code left behind in the void of the modern web.
          </p>
          <div className="flex flex-wrap justify-center gap-6 pt-12">
            <Button href="/archive" variant="primary">
              Enter the Crypt
            </Button>
            <Button href="/obituary-generator" variant="ghost">
              View Rituals
            </Button>
          </div>
        </div>
        <div className="absolute bottom-10 animate-bounce opacity-40">
          <ArrowDownIcon className="h-8 w-8 text-ghost-green" />
        </div>
      </section>

      {/* Recent departures */}
      <section className="mx-auto max-w-(--container-max) px-(--spacing-margin-mobile) py-(--spacing-section-gap) md:px-(--spacing-margin-desktop)">
        <SectionHeading title="RECENT DEPARTURES" />
        <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
          {RECENT_DEPARTURES.map((relic, index) => (
            <RelicCard
              key={relic.hexId}
              hexId={relic.hexId}
              period={relic.period}
              title={relic.title}
              description={relic.description}
              href={relic.href}
              transitionDelay={index * 0.15}
            >
              <div className="flex items-center justify-between">
                <div className="flex gap-2">
                  {relic.tags.map((tag) => (
                    <Chip key={tag.label} status={tag.status} label={tag.label} />
                  ))}
                </div>
                <SoulButton count={relic.votes} />
              </div>
            </RelicCard>
          ))}
        </div>
      </section>

      {/* Bury your platform CTA */}
      <section className="flex flex-col items-center px-(--spacing-margin-mobile) py-(--spacing-section-gap) text-center">
        <div className="separator-fade mb-24 max-w-(--container-max)" />
        <h2 className="mb-8 font-display text-headline-lg uppercase text-on-surface md:text-display-lg">
          BURY YOUR PLATFORM
        </h2>
        <p className="mb-12 max-w-xl font-body text-body-lg text-on-surface-variant">
          Submit a defunct service for permanent preservation in the graveyard&apos;s digital archives.
        </p>
        <form action="/submit" className="mb-8 w-full max-w-md">
          <TerminalInput name="service_name" placeholder="SERVICE_NAME_0x..." className="uppercase" />
        </form>
        <Button href="/submit" variant="primary" className="px-12 py-4 font-bold hover:-skew-x-3">
          INITIATE_BURIAL
        </Button>
        <Link
          href="/timeline"
          className="mt-16 font-mono text-label-mono text-on-surface-variant transition-colors hover:text-ghost-green"
        >
          Or browse the full timeline of digital extinction →
        </Link>
      </section>
    </>
  );
}
