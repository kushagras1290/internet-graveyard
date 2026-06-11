"use client";

import { useRef, type MouseEvent, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue, useSpring } from "motion/react";
import { formatCount } from "@/lib/format";
import { GlassCard } from "@/components/ui/GlassCard";
import { SoulButton } from "@/components/ui/SoulButton";
import { LinkIcon, SkullIcon, TerminalIcon, WarningIcon } from "@/components/ui/icons";

const RELIC_IMAGE_URL =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuAIqKnfhl8DXe4_5zVEaNKM9vg567-MqEVmd2SnUvOjC_a9jfXEAF7oBIRtNRNkZRVR4E1j9ASeoO4fjytaJusl-MKCz1TKA7JV-HkdNZy4q9wa7X0sq-IGdLbUbbjoP_77WPlN684KbrgQh9PaKwN7LRnaxH0ug03UvLIquStgKNcjd3iVex3ix0sxcqISEgKnv2bzg4ZE7hPfL-yMmuZTrY2bN1_ub79YAtFMlOAA1uXPICcksbarvpi7kWE4byyPW-ZVGE1Mf3tj";

const VOTES = 142_000;

interface FragmentLink {
  readonly hexId: string;
  readonly title: string;
  readonly description: string;
  readonly href: string;
}

const FRAGMENT_LINKS: readonly FragmentLink[] = [
  {
    hexId: "#012-G",
    title: "FRIENDSTER_LOG",
    description: "The original social network, lost to its own success.",
    href: "/memorials/friendster",
  },
  {
    hexId: "#036-H",
    title: "PING_NETWORK",
    description: "Apple's music social experiment that nobody opened.",
    href: "/memorials/ping",
  },
  {
    hexId: "#999-Z",
    title: "OBITUARY_GENERATOR",
    description: "Compose a eulogy for the next platform on the chopping block.",
    href: "/obituary-generator",
  },
];

interface MetadataRowProps {
  readonly icon: ReactNode;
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
        <span className={iconClassName ?? "h-5 w-5 text-ghost-green"}>{icon}</span>
        <span className="font-display text-headline-md text-on-surface">{value}</span>
      </div>
    </div>
  );
}

/**
 * Yik Yak relic detail page: the anonymous hyperlocal feed, mouse-parallax
 * glitch headline, eulogy terminal log, metadata panel, and soul tribute.
 */
export function YikYakMemorial() {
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
            Entry #026-X
          </span>
        </div>
        <motion.h1
          data-text="YIK YAK"
          style={{ x, y }}
          className="glitch-text mb-4 font-display text-display-lg uppercase leading-none tracking-tighter text-on-surface md:text-[120px]"
        >
          YIK YAK
        </motion.h1>
        <p className="font-display text-headline-md text-on-surface-variant">2013 — 2017</p>
      </section>

      <div className="grid grid-cols-1 gap-(--spacing-gutter) lg:grid-cols-12 lg:items-start">
        {/* Left column: visual + eulogy */}
        <div className="space-y-(--spacing-gutter) lg:col-span-8">
          <div className="group relative overflow-hidden border border-ghost-green/10 bg-surface/40 backdrop-blur-2xl transition-colors duration-500 hover:border-ghost-green/40">
            <div className="absolute right-4 top-4 z-10 bg-void/80 px-2 py-1 font-mono text-[10px] text-ghost-green">
              0x59_49_4b_59_41_4b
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
                Here lies <span className="font-bold text-on-surface">Yik Yak</span>, the
                hyperlocal anonymous feed that turned every college campus within a five-mile
                radius into a single shared, unmoderated subconscious.
              </p>
              <p>
                Launched from a dorm room in South Carolina, it spread through campuses faster
                than syllabus week regret. For a while it was a genuinely funny, weirdly
                communal bulletin board for dining-hall complaints and finals-week despair. Then
                the anonymity that made it fun also made it a vehicle for bullying, threats, and
                administrators on speed dial.
              </p>
              <p>
                In 2016, in a desperate bid for survival, Yik Yak introduced mandatory
                handles &mdash; surgically removing the one feature that defined it. The herd,
                unsurprisingly, did not stick around to watch. It dispersed to Snapchat and
                Instagram, and by 2017 the servers went dark for good.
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
              <MetadataRow
                icon={<SkullIcon className="h-5 w-5" />}
                label="Category"
                value="Social"
              />
              <MetadataRow
                icon={<WarningIcon className="h-5 w-5" />}
                iconClassName="h-5 w-5 text-corrupted-red"
                label="Cause of Death"
                value="Toxic Anonymity"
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
                  &ldquo;Anonymity isn&rsquo;t the bug. It&rsquo;s the entire product.&rdquo;
                </p>
                <p className="mt-2 text-right font-mono text-label-caps text-on-surface-variant">
                  — Yik Yak Co-Founder, 2014
                </p>
              </div>
            </div>
          </GlassCard>

          <SoulButton count={VOTES} className="mx-auto" />
          <p className="text-center font-mono text-[11px] text-on-surface-variant/40">
            {formatCount(VOTES)} souls have paid their respects.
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
