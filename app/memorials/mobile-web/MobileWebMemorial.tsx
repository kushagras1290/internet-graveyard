"use client";

import { useRef, type MouseEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue, useSpring } from "motion/react";
import { formatCount } from "@/lib/format";
import { GlassCard } from "@/components/ui/GlassCard";
import { SoulButton } from "@/components/ui/SoulButton";
import { ActivityIcon, LinkIcon, TerminalIcon, WarningIcon } from "@/components/ui/icons";

const RELIC_IMAGE_URL =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuByvHITpX8gIFlmpn621Re9MJ0cSVqP_-43uM8blU7aB8PNS49MJGQJUorOEy67R1unmA9vCmzS7RNRUY5yAGkFTCYDFZcEmSzkiKcL5Bwm113xozFHNOP1JtfC2-_LWODithUb1HjI69RWPxQhyIz83AlIemLCxGbAW0Jrnu6XUoSmaivhA7Df6UU9yNtAw2bKjHPkXhUdA_FgUAcx95PnooKIvziMuUlrrTtABJaRMogaGiMExQTQUyHBC7H2RH46fONXMNOh5F9c";

const VOTE_COUNT = 47_000;

interface FragmentLink {
  readonly hexId: string;
  readonly title: string;
  readonly description: string;
  readonly href: string;
}

const FRAGMENT_LINKS: readonly FragmentLink[] = [
  {
    hexId: "0x058-A",
    title: "TIMELINE_ARCHIVE",
    description: "Trace the full chronology of the platforms we lost.",
    href: "/timeline",
  },
  {
    hexId: "0x058-B",
    title: "YIK_YAK",
    description: "Anonymous, hyperlocal, and gone before the lawsuits settled.",
    href: "/memorials/yik-yak",
  },
  {
    hexId: "0x058-C",
    title: "GHOSTMAIL",
    description: "A 'minimalist' inbox that deleted your mail for you.",
    href: "/ghostmail",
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
 * The Mobile Web (WAP Era) relic detail page: the decade of monochrome
 * screens, painfully slow WAP gateways, and ringtone-download portals that
 * passed for "mobile internet" before the iPhone made it irrelevant
 * overnight.
 */
export function MobileWebMemorial() {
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
            Entry #058-X
          </span>
        </div>
        <motion.h1
          data-text="THE MOBILE WEB"
          style={{ x, y }}
          className="glitch-text mb-4 font-display text-display-lg uppercase leading-none tracking-tighter text-on-surface md:text-[120px]"
        >
          THE MOBILE WEB
        </motion.h1>
        <p className="font-display text-headline-md text-on-surface-variant">
          1999 — 2008 <span className="text-ghost-green">{"// WAP ERA"}</span>
        </p>
      </section>

      <div className="grid grid-cols-1 gap-(--spacing-gutter) lg:grid-cols-12 lg:items-start">
        {/* Left column: visual + eulogy */}
        <div className="space-y-(--spacing-gutter) lg:col-span-8">
          <div className="group relative overflow-hidden border border-ghost-green/10 bg-surface/40 backdrop-blur-2xl transition-colors duration-500 hover:border-ghost-green/40">
            <div className="absolute right-4 top-4 z-10 bg-void/80 px-2 py-1 font-mono text-[10px] text-ghost-green">
              0x57_41_50_30_31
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
                Here lies <span className="font-bold text-on-surface">the Mobile Web</span>, the
                decade-long detour where &ldquo;browsing the internet on your phone&rdquo; meant
                a 96x65 pixel monochrome screen, a numeric keypad, and the Wireless Application
                Protocol gateway slowly chewing through whatever was left of your prepaid minutes.
              </p>
              <p>
                Every carrier had its own walled-garden &ldquo;deck&rdquo; of WAP sites: horoscope
                pages, ringtone storefronts charging $2.99 for a MIDI rendition of a Nokia tune you
                already had built in, and news headlines that took eleven seconds per page to
                render over GPRS. It was, charitably, the internet — in the same way a postcard is
                a phone call.
              </p>
              <p>
                On January 9, 2007, Steve Jobs held up a device with a real browser, a capacitive
                touchscreen, and no WAP gateway in sight. Within eighteen months the entire
                ecosystem of carrier decks, micro-browsers, and ringtone portals was a punchline.
                The gateways stayed running, technically, serving pages to nobody, for years after.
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
              <MetadataRow icon={<ActivityIcon className="h-5 w-5" />} label="Category" value="Mobile" />
              <MetadataRow
                icon={<WarningIcon className="h-5 w-5" />}
                iconClassName="text-corrupted-red"
                label="Cause of Death"
                value="Obsolete"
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
                  &ldquo;The mobile internet is here, and our WAP portal puts the entire web in
                  your pocket.&rdquo;
                </p>
                <p className="mt-2 text-right font-mono text-label-caps text-on-surface-variant">
                  — Carrier Deck Product Director, 2003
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
