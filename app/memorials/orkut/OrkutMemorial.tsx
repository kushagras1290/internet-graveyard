"use client";

import { useRef, type MouseEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue, useSpring } from "motion/react";
import { formatCount } from "@/lib/format";
import { cn } from "@/lib/cn";
import { GlassCard } from "@/components/ui/GlassCard";
import { SoulButton } from "@/components/ui/SoulButton";
import { LinkIcon, SkullIcon, TerminalIcon, WarningIcon } from "@/components/ui/icons";

const RELIC_IMAGE_URL =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuA7OX5lQU4_ip7lQEk9MYE0kxnJdoKFjYApuo6JmsA5_gvJkT_DcQw6h3tw5_Ob0D5G9V-JiOV9QX34lpj4hlQHNm-da_6dq2cGo64e1UBVnP682eT3V_705qJ6eaCLH0d8Vj0x3JHAUX7nC59aG5Rs4Tc2ElynPRuPcg0GysnY7yNnvvIrDuNuqnE-9yCTSrZ3co9E1GmKRaD2KE2o12pmFZ595D3n-vgQAgM0fXlOM-qWaJWADfSc4YDd3jFFdGvbofB88-7xlDbn";

const VOTE_COUNT = 184_000;

interface FragmentLink {
  readonly hexId: string;
  readonly title: string;
  readonly description: string;
  readonly href: string;
}

const FRAGMENT_LINKS: readonly FragmentLink[] = [
  {
    hexId: "#008-B",
    title: "MYSPACE_TOP8",
    description: "The Top 8 friends and the autoplay anthem that started it all.",
    href: "/memorials/myspace",
  },
  {
    hexId: "#012-C",
    title: "FRIENDSTER_OG",
    description: "The original social graph, now lost in the void.",
    href: "/memorials/friendster",
  },
  {
    hexId: "#0FF-T",
    title: "ECHO_TIMELINE",
    description: "Trace the full collapse of the social web, year by year.",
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
        <span className={cn("h-5 w-5", iconClassName ?? "text-ghost-green")}>{icon}</span>
        <span className="font-display text-headline-md text-on-surface">{value}</span>
      </div>
    </div>
  );
}

/**
 * Orkut relic detail page: Google's first social network, a mouse-parallax
 * glitch headline, eulogy terminal log, metadata panel, and soul-vote CTA.
 */
export function OrkutMemorial() {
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
            Entry #004-X
          </span>
        </div>
        <motion.h1
          data-text="ORKUT"
          style={{ x, y }}
          className="glitch-text mb-4 font-display text-display-lg uppercase leading-none tracking-tighter text-on-surface md:text-[120px]"
        >
          ORKUT
        </motion.h1>
        <p className="font-display text-headline-md text-on-surface-variant">2004 — 2014</p>
      </section>

      <div className="grid grid-cols-1 gap-(--spacing-gutter) lg:grid-cols-12 lg:items-start">
        {/* Left column: visual + eulogy */}
        <div className="space-y-(--spacing-gutter) lg:col-span-8">
          <div className="group relative overflow-hidden border border-ghost-green/10 bg-surface/40 backdrop-blur-2xl transition-colors duration-500 hover:border-ghost-green/40">
            <div className="absolute right-4 top-4 z-10 bg-void/80 px-2 py-1 font-mono text-[10px] text-ghost-green">
              0x004_ORKUT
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
                Here lies <span className="font-bold text-on-surface">Orkut</span>, Google&rsquo;s
                first attempt at &ldquo;the social graph,&rdquo; launched in 2004 by an engineer
                who built it as a 20%-time side project and named it after himself. Bold move.
                Even bolder: it actually worked &mdash; just not where anyone in Mountain View
                expected.
              </p>
              <p>
                While Silicon Valley shrugged, Orkut quietly conquered Brazil and India,
                amassing tens of millions of users who filled its &ldquo;Communities&rdquo; and
                wrote each other heartfelt, slightly cursed &ldquo;scraps.&rdquo; By the end, over
                90% of all remaining traffic came from those two countries. Google noticed. Google
                did not care.
              </p>
              <p>
                In 2014, with Google+ freshly bolted onto every product the company owned, Orkut
                was switched off for good. No acquisition, no graceful handoff &mdash; just a
                shutdown notice and a decade of scraps, photos, and testimonials archived into the
                ether. The Communities went quiet. The candles, presumably, are still lit
                somewhere in Rio.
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
              <MetadataRow icon={<SkullIcon className="h-5 w-5" />} label="Category" value="Social" />
              <MetadataRow
                icon={<WarningIcon className="h-5 w-5" />}
                iconClassName="text-corrupted-red"
                label="Cause of Death"
                value="Shutdown By Owner"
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
                  &ldquo;We built a social network for the world. The world just happened to live
                  in São Paulo and Bangalore. We&rsquo;re fine with that. Mostly.&rdquo;
                </p>
                <p className="mt-2 text-right font-mono text-label-caps text-on-surface-variant">
                  — Orkut Engineering Lead, 2009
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
