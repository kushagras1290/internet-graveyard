"use client";

import { useRef, type MouseEvent, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue, useSpring } from "motion/react";
import { formatCount } from "@/lib/format";
import { GlassCard } from "@/components/ui/GlassCard";
import { SoulButton } from "@/components/ui/SoulButton";
import { LinkIcon, ShareIcon, TerminalIcon, WarningIcon } from "@/components/ui/icons";

const RELIC_IMAGE_URL =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBq-aBrycrvs5iBFG_DgfEMoV77YXPfn6GN73F7DypuLMjZNhk6idQsyVckLRz0n18Aa5_BThMbrLVaErbn6_WmHwYUy9ayXrBk7JCtUqoEG1FtHI5xvg5IQOXFmfCbgzrELX_MrpYp20yexPA1MULrluyGq_LgCBeXTpSTXpOSI4ek3T2l7Ce-BhIRt0XS_rrCvEy3bC2GNJFQfi5wgnZPTaxFdVjyKUvRJrYkdBBQGE3TJFcdo-y48B3zpUeuOtoOr6uL2feDVQDd";

const VOTES = 64_000;

interface FragmentLink {
  readonly hexId: string;
  readonly title: string;
  readonly description: string;
  readonly href: string;
}

const FRAGMENT_LINKS: readonly FragmentLink[] = [
  {
    hexId: "#004-A",
    title: "ORKUT_CIRCLES",
    description: "Google's first attempt at the social graph, also deceased.",
    href: "/memorials/orkut",
  },
  {
    hexId: "#8821-X",
    title: "GHOSTMAIL",
    description: "Another inbox that promised simplicity and delivered silence.",
    href: "/ghostmail",
  },
  {
    hexId: "#000-T",
    title: "DEATH_TIMELINE",
    description: "Trace the chronology of every platform laid to rest.",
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
        <span className={iconClassName ?? "h-5 w-5 text-ghost-green"}>{icon}</span>
        <span className="font-display text-headline-md text-on-surface">{value}</span>
      </div>
    </div>
  );
}

/**
 * Google+ relic detail page: the forced identity layer, mouse-parallax
 * glitch headline, eulogy terminal log, metadata panel, and soul tribute.
 */
export function GooglePlusMemorial() {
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
            Entry #021-X
          </span>
        </div>
        <motion.h1
          data-text="GOOGLE+"
          style={{ x, y }}
          className="glitch-text mb-4 font-display text-display-lg uppercase leading-none tracking-tighter text-on-surface md:text-[120px]"
        >
          GOOGLE+
        </motion.h1>
        <p className="font-display text-headline-md text-on-surface-variant">2011 — 2019</p>
      </section>

      <div className="grid grid-cols-1 gap-(--spacing-gutter) lg:grid-cols-12 lg:items-start">
        {/* Left column: visual + eulogy */}
        <div className="space-y-(--spacing-gutter) lg:col-span-8">
          <div className="group relative overflow-hidden border border-ghost-green/10 bg-surface/40 backdrop-blur-2xl transition-colors duration-500 hover:border-ghost-green/40">
            <div className="absolute right-4 top-4 z-10 bg-void/80 px-2 py-1 font-mono text-[10px] text-ghost-green">
              0x47_4f_4f_47_4c_45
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
                Here lies <span className="font-bold text-on-surface">Google+</span>, the social
                network nobody joined but everybody had, thanks to a company-wide mandate that
                quietly bolted a profile onto every YouTube comment, every Gmail contact, and
                every unsuspecting Android user.
              </p>
              <p>
                Circles let you sort your friends into elaborate Venn diagrams nobody asked for.
                Hangouts was actually good, so naturally it got spun off and slowly dismantled.
                Meanwhile the &ldquo;ghost town&rdquo; jokes wrote themselves &mdash; engagement
                metrics consisted mostly of tech bloggers reviewing tech blogger posts about how
                empty Google+ was.
              </p>
              <p>
                The end arrived not with a bang but a bug report: a 2018 API flaw exposed private
                profile data for hundreds of thousands of users, and Google, perhaps relieved to
                finally have a reason, announced the consumer version&rsquo;s shutdown within the
                year. The Circles closed for good.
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
                icon={<ShareIcon className="h-5 w-5" />}
                label="Category"
                value="Social"
              />
              <MetadataRow
                icon={<WarningIcon className="h-5 w-5" />}
                iconClassName="h-5 w-5 text-corrupted-red"
                label="Cause of Death"
                value="Data Breach"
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
                  &ldquo;This isn&rsquo;t a social network. It&rsquo;s a social layer across all
                  of Google.&rdquo;
                </p>
                <p className="mt-2 text-right font-mono text-label-caps text-on-surface-variant">
                  — Google+ Project Lead, 2011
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
