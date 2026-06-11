"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { NAV_GROUPS } from "@/lib/navigation";
import { CloseIcon, MenuIcon, TerminalIcon } from "@/components/ui/icons";

const QUICK_LINKS = [
  { label: "ARCHIVE", href: "/archive" },
  { label: "TIMELINE", href: "/timeline" },
  { label: "RITUALS", href: "/obituary-generator" },
] as const;

export function Header() {
  const [indexOpen, setIndexOpen] = useState(false);

  useEffect(() => {
    if (!indexOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [indexOpen]);

  return (
    <>
      <nav className="fixed left-0 top-0 z-50 flex w-full items-center justify-between border-b border-ghost-green/10 bg-surface/30 px-5 py-4 shadow-[0_0_15px_rgba(74,222,128,0.1)] backdrop-blur-xl md:px-16">
        <Link
          href="/"
          data-text="INTERNET GRAVEYARD"
          className="glitch-text font-display text-headline-md uppercase tracking-tighter text-ghost-green"
        >
          INTERNET GRAVEYARD
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {QUICK_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="py-1 font-mono text-label-mono text-on-surface-variant transition-all duration-300 hover:bg-ghost-green/5 hover:text-ghost-green"
            >
              {link.label}
            </Link>
          ))}
          <Link href="/terminal" aria-label="Terminal entrance" className="text-ghost-green transition-transform hover:scale-110">
            <TerminalIcon className="h-5 w-5" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setIndexOpen(true)}
          aria-label="Open site index"
          className="focus-ghost text-ghost-green transition-transform hover:scale-110"
        >
          <MenuIcon className="h-6 w-6" />
        </button>
      </nav>

      <AnimatePresence>
        {indexOpen && <SiteIndexOverlay onClose={() => setIndexOpen(false)} />}
      </AnimatePresence>
    </>
  );
}

function SiteIndexOverlay({ onClose }: { onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="fixed inset-0 z-[60] overflow-y-auto bg-void/95 backdrop-blur-2xl"
    >
      <div className="mx-auto max-w-(--container-max) px-5 py-24 md:px-16">
        <div className="mb-16 flex items-center justify-between">
          <span className="font-mono text-label-caps uppercase tracking-[0.4em] text-ghost-green">
            SITE_INDEX
          </span>
          <button type="button" onClick={onClose} aria-label="Close site index" className="focus-ghost text-ghost-green">
            <CloseIcon className="h-6 w-6" />
          </button>
        </div>
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-5">
          {NAV_GROUPS.map((group) => (
            <div key={group.title}>
              <h3 className="mb-4 font-display text-headline-md uppercase text-ghost-green">{group.title}</h3>
              <ul className="space-y-3">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={onClose}
                      className="font-mono text-label-mono text-on-surface-variant transition-colors hover:text-ghost-green"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
