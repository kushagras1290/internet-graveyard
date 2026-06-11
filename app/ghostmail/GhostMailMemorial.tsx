"use client";

import { useRef, useState, type MouseEvent, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue, useSpring } from "motion/react";
import { formatCount } from "@/lib/format";
import { cn } from "@/lib/cn";
import { GlassCard } from "@/components/ui/GlassCard";
import {
  DoubleChevronUpIcon,
  LinkIcon,
  MailIcon,
  SparkleIcon,
  TerminalIcon,
  WarningIcon,
} from "@/components/ui/icons";

const RELIC_IMAGE_URL =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuDwR7U5h6oUb4IIMVu1o8E6R98T7jKg8UITipW1o9396m8LC1KDl632J6aHvhi8NIIkgxF20XE1eLC95KsrH3KLKPuCjCBU3NWEZ_2QR6GJWgI5OYm9zWCISxXeE92IghLEKnb4i6dfdNaLoQkJtqDdSeR2LxJhLKaKgSHGgyBLL7eGZ7Gbp_0mr-ADsZKQ6Jr9PNt-IwWTx4LEzBqvDxzT7s43N884_69Vp9APLb-bNhWY9oL47B_fjNp7QFxuFiv_J3UaElx1_XK0";

const INITIAL_VOTES = 4_102;
const SOUL_PARTICLE_COUNT = 8;
const SOUL_LIFETIME_MS = 1600;

interface FragmentLink {
  readonly hexId: string;
  readonly title: string;
  readonly description: string;
  readonly href: string;
}

const FRAGMENT_LINKS: readonly FragmentLink[] = [
  {
    hexId: "#321-A",
    title: "VINE_LOOPS",
    description: "A 6-second eternity of chaotic digital energy.",
    href: "/memorials/vine",
  },
  {
    hexId: "#992-B",
    title: "ORKUT_SOCIAL",
    description: "The proto-social graveyard of global connections.",
    href: "/memorials/orkut",
  },
  {
    hexId: "#042-C",
    title: "GEOCITIES_PRO",
    description: "Under construction... forever.",
    href: "/archive",
  },
];

interface SoulParticle {
  readonly id: number;
  readonly offset: number;
  readonly delay: number;
}

let soulIdCounter = 0;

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
 * GhostMail relic detail page: a single fallen "minimalist" email service,
 * with a mouse-parallax glitch headline, eulogy terminal log, metadata
 * panel, and an "upvote soul" CTA that launches a particle burst.
 */
export function GhostMailMemorial() {
  const heroRef = useRef<HTMLDivElement>(null);
  const x = useSpring(useMotionValue(0), { stiffness: 100, damping: 20 });
  const y = useSpring(useMotionValue(0), { stiffness: 100, damping: 20 });

  const [voted, setVoted] = useState(false);
  const [souls, setSouls] = useState<readonly SoulParticle[]>([]);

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

  const handleUpvote = () => {
    setVoted((prev) => !prev);

    const burst: SoulParticle[] = Array.from({ length: SOUL_PARTICLE_COUNT }, () => ({
      id: soulIdCounter++,
      offset: Math.random() * 140 - 70,
      delay: Math.random() * 0.4,
    }));
    setSouls((prev) => [...prev, ...burst]);

    const burstIds = new Set(burst.map((soul) => soul.id));
    setTimeout(() => {
      setSouls((prev) => prev.filter((soul) => !burstIds.has(soul.id)));
    }, SOUL_LIFETIME_MS);
  };

  const voteCount = voted ? INITIAL_VOTES + 1 : INITIAL_VOTES;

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
            Entry #8821-X
          </span>
        </div>
        <motion.h1
          data-text="GHOSTMAIL"
          style={{ x, y }}
          className="glitch-text mb-4 font-display text-display-lg uppercase leading-none tracking-tighter text-on-surface md:text-[120px]"
        >
          GHOSTMAIL
        </motion.h1>
        <p className="font-display text-headline-md text-on-surface-variant">2014 — 2019</p>
      </section>

      <div className="grid grid-cols-1 gap-(--spacing-gutter) lg:grid-cols-12 lg:items-start">
        {/* Left column: visual + eulogy */}
        <div className="space-y-(--spacing-gutter) lg:col-span-8">
          <div className="group relative overflow-hidden border border-ghost-green/10 bg-surface/40 backdrop-blur-2xl transition-colors duration-500 hover:border-ghost-green/40">
            <div className="absolute right-4 top-4 z-10 bg-void/80 px-2 py-1 font-mono text-[10px] text-ghost-green">
              0x47_48_4f_53_54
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
                Here lies <span className="font-bold text-on-surface">GhostMail</span>, the
                &ldquo;minimalist&rdquo; savior of our digital souls that promised to make
                communication &ldquo;effortless&rdquo; by hiding the very thing it was designed
                for: messages.
              </p>
              <p>
                GhostMail was the darling of the productivity cult, famously boasting a
                &lsquo;Zero-Inbox&rsquo; algorithm that literally deleted emails it deemed
                &lsquo;unimportant&rsquo; without asking. It was bold. It was visionary. It was
                absolutely infuriating for anyone expecting a paycheck or a legal summons.
              </p>
              <p>
                In the end, GhostMail didn&rsquo;t succumb to competition. It simply vanished
                into the same ethereal void it celebrated. It left behind thousands of confused
                users and millions of &ldquo;Important notification!&rdquo; pings that eventually
                coalesced into a singular, high-pitched scream of Notification Fatigue.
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
              <MetadataRow icon={<MailIcon className="h-5 w-5" />} label="Category" value="Email Tool" />
              <MetadataRow
                icon={<WarningIcon className="h-5 w-5" />}
                iconClassName="text-corrupted-red"
                label="Cause of Death"
                value="Notification Fatigue"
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
                  &ldquo;The inbox is empty because the inbox doesn&rsquo;t exist. Perfection
                  achieved.&rdquo;
                </p>
                <p className="mt-2 text-right font-mono text-label-caps text-on-surface-variant">
                  — GhostMail Founder, 2015
                </p>
              </div>
            </div>
          </GlassCard>

          <button
            type="button"
            onClick={handleUpvote}
            aria-pressed={voted ? "true" : "false"}
            className="group relative flex w-full flex-col items-center justify-center gap-2 overflow-hidden border border-ghost-green py-8 font-display text-headline-md text-ghost-green shadow-[0_0_0_rgba(74,222,128,0)] transition-all duration-500 hover:bg-ghost-green hover:text-void hover:shadow-[0_0_40px_rgba(74,222,128,0.4)] focus-ghost"
          >
            <DoubleChevronUpIcon
              className={cn("h-8 w-8 transition-transform duration-300", voted && "-translate-y-1")}
            />
            UPVOTE SOUL
            <span className="absolute inset-0 bg-ghost-green/10 opacity-0 transition-opacity group-hover:opacity-100" />
            <span className="pointer-events-none absolute inset-0 flex items-center justify-center" aria-hidden="true">
              {souls.map((soul) => (
                <SparkleIcon
                  key={soul.id}
                  className="soul-particle absolute h-3 w-3"
                  style={{ left: `${soul.offset}px`, animationDelay: `${soul.delay}s` }}
                />
              ))}
            </span>
          </button>
          <p className="text-center font-mono text-[11px] text-on-surface-variant/40">
            {formatCount(voteCount)} souls have paid their respects.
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
