"use client";

import { useRef, type MouseEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue, useSpring } from "motion/react";
import { formatCount } from "@/lib/format";
import { GlassCard } from "@/components/ui/GlassCard";
import { SoulButton } from "@/components/ui/SoulButton";
import { LinkIcon, TerminalIcon, VolumeIcon, WarningIcon } from "@/components/ui/icons";

const RELIC_IMAGE_URL =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBRAwC0OeUFxUi4Irb2yISykSRZBxDik8MUTOKQSqZvJ_NW7Fnj5W1xpBp5JEg9SXixBOFoBFiXGiL3w3LsN0Un7OaIOUG7psUNuSYJQmKTP1P-du1-xujZS--xsZkQSPDehGQjwoi8kdbBG43QiKFlBPCkVs8Gddv-6eLNr4Zjc3CJrH2AIOz9Agq4V2aB3MSl2gn2_UY3bEAY6RuK6LfojGHSD_KhUntEr2inQT1hLFP4Fe6K42a1TR_tLSC6MhMA1ulGLl2kPeC2";

const VOTE_COUNT = 89_000;

interface FragmentLink {
  readonly hexId: string;
  readonly title: string;
  readonly description: string;
  readonly href: string;
}

const FRAGMENT_LINKS: readonly FragmentLink[] = [
  {
    hexId: "0x047-A",
    title: "FLASH_GAMES",
    description: "An entire generation of browser entertainment, deprecated overnight.",
    href: "/memorials/flash-games",
  },
  {
    hexId: "0x047-B",
    title: "PING_NETWORK",
    description: "Apple's music-social experiment that never found its room.",
    href: "/memorials/ping",
  },
  {
    hexId: "0x047-C",
    title: "TIMELINE_ARCHIVE",
    description: "Trace the full chronology of the platforms we lost.",
    href: "/timeline",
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
 * Turntable.fm relic detail page: the DJ-booth listening-room service that
 * let strangers spin real licensed tracks together, struck down by the
 * sheer cost of music rights before its community could grow into them.
 */
export function TurntableFmMemorial() {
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
            Entry #047-X
          </span>
        </div>
        <motion.h1
          data-text="TURNTABLE.FM"
          style={{ x, y }}
          className="glitch-text mb-4 font-display text-display-lg uppercase leading-none tracking-tighter text-on-surface md:text-[120px]"
        >
          TURNTABLE.FM
        </motion.h1>
        <p className="font-display text-headline-md text-on-surface-variant">2011 — 2013</p>
      </section>

      <div className="grid grid-cols-1 gap-(--spacing-gutter) lg:grid-cols-12 lg:items-start">
        {/* Left column: visual + eulogy */}
        <div className="space-y-(--spacing-gutter) lg:col-span-8">
          <div className="group relative overflow-hidden border border-ghost-green/10 bg-surface/40 backdrop-blur-2xl transition-colors duration-500 hover:border-ghost-green/40">
            <div className="absolute right-4 top-4 z-10 bg-void/80 px-2 py-1 font-mono text-[10px] text-ghost-green">
              0x54_52_4e_54_42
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
                Here lies <span className="font-bold text-on-surface">Turntable.fm</span>, the
                pixel-art listening room where five strangers and their cartoon avatars could pack
                a virtual booth and take turns DJing real, licensed tracks to a crowd of bobbing
                heads and floating &ldquo;awesome&rdquo; bubbles.
              </p>
              <p>
                For one feverish stretch of 2011, every tech blogger, indie band, and bored office
                worker on the internet was crammed into the same handful of rooms. Investors threw
                money at it. Bands did surprise sets in it. Then the major labels remembered they
                owned the music being played, and decided that &ldquo;people enjoying songs
                together&rdquo; was a billable event.
              </p>
              <p>
                Turntable.fm spent its final years rebranding, pivoting, and quietly negotiating
                licensing fees it could never actually afford, before the servers went dark and the
                booth emptied out for good. The avatars are still up there, mid-nod, waiting for a
                drop that never comes.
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
              <MetadataRow icon={<VolumeIcon className="h-5 w-5" />} label="Category" value="Audio" />
              <MetadataRow
                icon={<WarningIcon className="h-5 w-5" />}
                iconClassName="text-corrupted-red"
                label="Cause of Death"
                value="Licensing Costs"
              />
              <div>
                <span className="mb-1 block font-mono text-[10px] uppercase tracking-widest text-on-surface-variant/50">
                  Current Status
                </span>
                <div className="flex items-center gap-3">
                  <span className="h-3 w-3 animate-pulse rounded-full bg-dead-purple-bright" />
                  <span className="font-display text-headline-md text-on-surface">
                    Lost in the Void
                  </span>
                </div>
              </div>
              <div className="border-l-2 border-ghost-green bg-surface-high/30 p-4">
                <p className="font-mono text-label-mono italic text-on-surface-variant">
                  &ldquo;We&rsquo;re not a record label. We just built the room where everyone
                  wanted to hang out in one. Apparently that&rsquo;s the same thing.&rdquo;
                </p>
                <p className="mt-2 text-right font-mono text-label-caps text-on-surface-variant">
                  — Turntable.fm Co-Founder, 2012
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
