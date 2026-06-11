"use client";

import { useRef, type MouseEvent, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue, useSpring } from "motion/react";
import { formatCount } from "@/lib/format";
import { cn } from "@/lib/cn";
import { GlassCard } from "@/components/ui/GlassCard";
import { SoulButton } from "@/components/ui/SoulButton";
import { LinkIcon, TerminalIcon, VolumeIcon, WarningIcon } from "@/components/ui/icons";

const RELIC_IMAGE_URL =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuDnITI3iSuD4s1RODjuSRhJFwvvlhB6aN8wbyBbDAImjNeD25SjB1Bb5zzaq4LaC95KCuhwampcvYcy0UWRkcR-wCG1rKg0bWqokqP4ErUbSsNWHYgE_8A-wkPKeWlfr3dqwX7tSlyf4Lwpky6RDdZnMyimKwPIgidGGh0HGKErGm4iOtBY3MoSvdXZvKeAUxzQkK7bWLMpn3LUX5qw2hwC5GaO_oMHjE4J8OlkrhoGk72NdESuyr5f6YyuRYaQDnw_v7k9In81RyuO";

const VOTE_COUNT = 21_000;

interface FragmentLink {
  readonly hexId: string;
  readonly title: string;
  readonly description: string;
  readonly href: string;
}

const FRAGMENT_LINKS: readonly FragmentLink[] = [
  {
    hexId: "0x047_B",
    title: "TURNTABLE_FM",
    description: "DJ avatars spinning real tracks, crushed by licensing fees.",
    href: "/memorials/turntable-fm",
  },
  {
    hexId: "0x021_C",
    title: "GPLUS_CIRCLES",
    description: "Google's forced identity layer, deleted after a data breach.",
    href: "/memorials/google-plus",
  },
  {
    hexId: "0x000_D",
    title: "TIMELINE_VIEW",
    description: "A chronological scroll through the entire dead web.",
    href: "/timeline",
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
        <span className={cn("h-5 w-5", iconClassName ?? "text-ghost-green")}>{icon}</span>
        <span className="font-display text-headline-md text-on-surface">{value}</span>
      </div>
    </div>
  );
}

/**
 * Ping relic detail page: Apple's 2010 attempt at a music-focused social
 * network, bundled into iTunes and abandoned within two years.
 */
export function PingMemorial() {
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
            Entry #036-X
          </span>
        </div>
        <motion.h1
          data-text="PING"
          style={{ x, y }}
          className="glitch-text mb-4 font-display text-display-lg uppercase leading-none tracking-tighter text-on-surface md:text-[120px]"
        >
          PING
        </motion.h1>
        <p className="font-display text-headline-md text-on-surface-variant">2010 — 2012</p>
      </section>

      <div className="grid grid-cols-1 gap-(--spacing-gutter) lg:grid-cols-12 lg:items-start">
        {/* Left column: visual + eulogy */}
        <div className="space-y-(--spacing-gutter) lg:col-span-8">
          <div className="group relative overflow-hidden border border-ghost-green/10 bg-surface/40 backdrop-blur-2xl transition-colors duration-500 hover:border-ghost-green/40">
            <div className="absolute right-4 top-4 z-10 bg-void/80 px-2 py-1 font-mono text-[10px] text-ghost-green">
              0x036_APING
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
                Here lies <span className="font-bold text-on-surface">Ping</span>, Apple&rsquo;s
                2010 bid to make iTunes social. Follow your favorite artists, see what your
                friends were buying, post a review of an album &mdash; all from inside the most
                joyless piece of software ever to sync a phone.
              </p>
              <p>
                Steve Jobs called it &ldquo;Facebook meets Twitter meets iTunes.&rdquo; Facebook
                called it a rights violation and blocked Ping from connecting to its social graph
                on day one. With no friend network to inherit, Ping launched into a room with
                nobody in it, and the room was iTunes 10, which nobody wanted to be in either.
              </p>
              <p>
                Two years of spam-filled artist pages and tumbleweed activity feeds later, Apple
                pulled Ping quietly, folding whatever was left into Twitter and Facebook
                integrations that actually worked. No farewell post. No blog. Just one fewer tab
                in a sidebar nobody clicked.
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
              <MetadataRow icon={<VolumeIcon className="h-5 w-5" />} label="Category" value="Social" />
              <MetadataRow
                icon={<WarningIcon className="h-5 w-5" />}
                iconClassName="text-corrupted-red"
                label="Cause of Death"
                value="Low Adoption"
              />
              <div>
                <span className="mb-1 block font-mono text-[10px] uppercase tracking-widest text-on-surface-variant/50">
                  Current Status
                </span>
                <div className="flex items-center gap-3">
                  <span className="h-3 w-3 animate-pulse rounded-full bg-dead-purple-bright" />
                  <span className="font-display text-headline-md text-on-surface">Lost in the Void</span>
                </div>
              </div>
              <div className="border-l-2 border-ghost-green bg-surface-high/30 p-4">
                <p className="font-mono text-label-mono italic text-on-surface-variant">
                  &ldquo;It&rsquo;s the social network for music. We just need everyone&rsquo;s
                  friends. We&rsquo;ll get to that part later.&rdquo;
                </p>
                <p className="mt-2 text-right font-mono text-label-caps text-on-surface-variant">
                  — Apple iTunes Executive, 2010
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
