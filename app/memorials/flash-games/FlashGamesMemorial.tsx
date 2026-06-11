"use client";

import { useRef, type MouseEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue, useSpring } from "motion/react";
import { formatCount } from "@/lib/format";
import { GlassCard } from "@/components/ui/GlassCard";
import { SoulButton } from "@/components/ui/SoulButton";
import { BoltIcon, LinkIcon, TerminalIcon, WarningIcon } from "@/components/ui/icons";

const RELIC_IMAGE_URL =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCzuVQWwR0e9DnVtTQODcytiQVJVK46sps93G3yFdN9Ju39O9uXSGSZ4RdprVwsOVflbLAIE9AWlFqokKM7Slk9XdWJUWlY8EH9BSKYE3AgV8-1K9njrK2XwsqKU63IK-M8-hDP1WGecVti1ezQYMslQIgJUSKfYUaF5dzSAqx2IdxWwh1oA5-zVxN5c9hTjcgWTT2EA0QuHlg72vTrYVHLBfOUOx8dF-Rxz1u21LXNMcSxa9GfBL82uqLX0TRTsjiceBvVreqUpbQR";

const VOTE_COUNT = 1_900_000;

interface FragmentLink {
  readonly hexId: string;
  readonly title: string;
  readonly description: string;
  readonly href: string;
}

const FRAGMENT_LINKS: readonly FragmentLink[] = [
  {
    hexId: "0x053-A",
    title: "ARCHIVE_VAULT",
    description: "Browse the full tombstone archive of dead platforms.",
    href: "/archive",
  },
  {
    hexId: "0x053-B",
    title: "TURNTABLE_FM",
    description: "A DJ booth full of avatars, frozen mid-set since 2013.",
    href: "/memorials/turntable-fm",
  },
  {
    hexId: "0x053-C",
    title: "OBITUARY_GENERATOR",
    description: "Draft a eulogy for whatever you're about to lose next.",
    href: "/obituary-generator",
  },
];

interface MetadataRowProps {
  readonly icon: React.ReactNode;
  readonly iconClassName?: string;
  readonly label: string;
  readonly value: string;
}

function MetadataRow({ icon, iconClassName, label, value }: MetadataRowProps) {
  return (
    <div>
      <span className="mb-1 block font-mono text-[10px] uppercase tracking-widest text-on-surface-variant/50">
        {label}
      </span>
      <div className="flex items-center gap-3">
        <span className={iconClassName ?? "text-ghost-green"}>{icon}</span>
        <span className="font-display text-headline-md text-on-surface">{value}</span>
      </div>
    </div>
  );
}

/**
 * Flash Games relic detail page: a quarter-century of browser-native arcades,
 * portals, and platformers, terminated in a single coordinated act of
 * planned obsolescence when Adobe killed Flash Player on December 31, 2020.
 */
export function FlashGamesMemorial() {
  const heroRef = useRef<HTMLDivElement>(null);
  const x = useSpring(useMotionValue(0), { stiffness: 100, damping: 20 });
  const y = useSpring(useMotionValue(0), { stiffness: 100, damping: 20 });

  const handleHeroMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = heroRef.current?.getBoundingClientRect();
    if (!rect) return;
    x.set((rect.width / 2 - (event.clientX - rect.left)) / 25);
    y.set((rect.height / 2 - (event.clientY - rect.top)) / 25);
  };

  const handleHeroMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <>
      <section
        ref={heroRef}
        onMouseMove={handleHeroMouseMove}
        onMouseLeave={handleHeroMouseLeave}
        className="mb-24 flex flex-col items-center text-center md:items-start md:text-left"
      >
        <div className="mb-6 inline-block border border-ghost-green/30 px-3 py-1">
          <span className="font-mono text-label-caps uppercase tracking-widest text-ghost-green">
            Entry #053-X
          </span>
        </div>
        <motion.h1
          data-text="FLASH GAMES"
          style={{ x, y }}
          className="glitch-text mb-4 font-display text-display-lg uppercase leading-none tracking-tighter text-on-surface md:text-[120px]"
        >
          FLASH GAMES
        </motion.h1>
        <p className="font-display text-headline-md text-on-surface-variant">1996 — 2020</p>
      </section>

      <div className="grid grid-cols-1 gap-(--spacing-gutter) lg:grid-cols-12 lg:items-start">
        {/* Left column: visual + eulogy */}
        <div className="space-y-(--spacing-gutter) lg:col-span-8">
          <div className="group relative overflow-hidden border border-ghost-green/10 bg-surface/40 backdrop-blur-2xl transition-colors duration-500 hover:border-ghost-green/40">
            <div className="absolute right-4 top-4 z-10 bg-void/80 px-2 py-1 font-mono text-[10px] text-ghost-green">
              0x46_4c_41_53_48
            </div>
            <div className="relative aspect-video w-full">
              <Image
                src={RELIC_IMAGE_URL}
                alt=""
                fill
                priority
                sizes="(min-width: 1024px) 66vw, 100vw"
                className="object-cover grayscale brightness-75 transition-all duration-700 group-hover:grayscale-0 group-hover:brightness-100"
              />
              <div className="pointer-events-none absolute inset-0 bg-ghost-green/5 mix-blend-overlay" />
            </div>
          </div>

          <div className="relative overflow-hidden border-t border-ghost-green/20 bg-surface-lowest p-8">
            <h3 className="mb-6 flex items-center gap-2 font-mono text-label-caps uppercase tracking-widest text-ghost-green">
              <TerminalIcon className="h-4 w-4" />
              TERMINAL_LOG: EULOGY.TXT
            </h3>
            <div className="max-w-2xl space-y-4 font-mono text-label-mono leading-relaxed text-on-surface-variant">
              <p className="italic text-ghost-green">&gt; ACCESSING ARCHIVAL DATA...</p>
              <p>
                Here lies <span className="font-bold text-on-surface">Flash Games</span>, the
                janky, glorious, ad-wrapped browser arcade that ran on a plugin nobody trusted but
                everybody installed anyway. For twenty-four years it was the only place on the
                internet where a teenager with a pirated copy of Flash and too much free time
                could ship a game to millions of people by Friday.
              </p>
              <p>
                Alien Hominid, Line Rider, Fancy Pants Adventure, Crimson Room — entire genres of
                game design were born in tiny embedded windows on portal sites, built by people
                who would go on to found real studios. Then mobile happened, security patches
                stopped coming, and Adobe spent years quietly walking away from its own format.
              </p>
              <p>
                On December 31, 2020, Flash Player officially stopped working everywhere, all at
                once. No sequel, no migration path, no &ldquo;export to HTML5&rdquo; button that
                actually worked for most of it. Hundreds of thousands of games simply stopped
                loading mid-scroll, mid-level, mid-high-score, and stayed that way.
              </p>
              <p className="blink-cursor text-ghost-green">EOF</p>
            </div>
          </div>
        </div>

        {/* Right column: metadata + CTA */}
        <div className="space-y-(--spacing-gutter) lg:col-span-4">
          <GlassCard className="p-8">
            <h3 className="mb-8 border-b border-outline-variant pb-4 font-mono text-label-caps uppercase tracking-widest text-on-surface-variant">
              FILE_METADATA
            </h3>
            <div className="space-y-8">
              <MetadataRow icon={<BoltIcon className="h-5 w-5" />} label="Category" value="Games" />
              <MetadataRow
                icon={<WarningIcon className="h-5 w-5" />}
                iconClassName="text-corrupted-red"
                label="Cause of Death"
                value="Tech Deprecation"
              />
              <div>
                <span className="mb-1 block font-mono text-[10px] uppercase tracking-widest text-on-surface-variant/50">
                  Current Status
                </span>
                <div className="flex items-center gap-3">
                  <span className="h-3 w-3 animate-pulse rounded-full bg-corrupted-red" />
                  <span className="font-display text-headline-md text-on-surface">Buried</span>
                </div>
              </div>
              <div className="border-l-2 border-ghost-green bg-surface-high/30 p-4">
                <p className="font-mono text-label-mono italic text-on-surface-variant">
                  &ldquo;HTML5 is the future of the open web. Flash had a great run, but it&rsquo;s
                  time to let it go.&rdquo;
                </p>
                <p className="mt-2 text-right font-mono text-label-caps text-on-surface-variant">
                  — Adobe Platform Lead, 2017
                </p>
              </div>
            </div>
          </GlassCard>

          <SoulButton count={VOTE_COUNT} className="mx-auto" />
          <p className="text-center font-mono text-[11px] text-on-surface-variant/40">
            {formatCount(VOTE_COUNT)} souls have paid their respects.
          </p>
        </div>
      </div>

      {/* Fragment links */}
      <section className="mt-(--spacing-section-gap)">
        <h2 className="mb-12 border-b border-ghost-green/10 pb-4 font-display text-headline-lg text-ghost-green">
          FRAGMENT_LINKS
        </h2>
        <div className="grid grid-cols-1 gap-(--spacing-gutter) md:grid-cols-3">
          {FRAGMENT_LINKS.map((fragment) => (
            <Link
              key={fragment.hexId}
              href={fragment.href}
              className="group relative border border-ghost-green/10 bg-surface/40 p-6 backdrop-blur-2xl transition-colors duration-500 hover:border-ghost-green/40 focus-ghost"
            >
              <div className="mb-4 flex items-start justify-between">
                <LinkIcon className="h-5 w-5 text-ghost-green" />
                <span className="font-mono text-[10px] text-on-surface-variant">{fragment.hexId}</span>
              </div>
              <h4 className="mb-2 font-display text-headline-md text-on-surface transition-colors group-hover:text-ghost-green">
                {fragment.title}
              </h4>
              <p className="font-body text-sm text-on-surface-variant">{fragment.description}</p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
