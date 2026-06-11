"use client";

import { useState } from "react";
import { GlassCard } from "@/components/ui/GlassCard";
import { cn } from "@/lib/cn";

type LegalTabId = "terms" | "privacy" | "cookies";

interface LegalSection {
  readonly heading: string;
  readonly body: string;
}

interface LegalDocument {
  readonly id: LegalTabId;
  readonly label: string;
  readonly sections: readonly LegalSection[];
}

const LEGAL_DOCUMENTS: readonly LegalDocument[] = [
  {
    id: "terms",
    label: "TERMS_OF_SERVICE",
    sections: [
      {
        heading: "Section 1.0: Acceptance of Decay",
        body: "By accessing the Internet Graveyard, you acknowledge that all content within is preserved in a state of digital rigor mortis. Nothing here is current, supported, or expected to function as it once did. Use at your own existential risk.",
      },
      {
        heading: "Section 2.1: Permitted Use",
        body: "You may browse, search, and pay respects to any memorial in the archive. You may not attempt to resurrect, reanimate, or otherwise restore service to any deceased platform, regardless of how strongly you feel about Vine's comeback potential.",
      },
      {
        heading: "Section 3.4: User Submissions",
        body: "Submissions made through the Submission Guide grant the Internet Graveyard a perpetual, non-exclusive license to display your eulogy, even if it is bad. Especially if it is bad. Bad eulogies are, in fact, our favorite kind.",
      },
      {
        heading: "Section 4.2: No Resurrection Clause",
        body: "We do not sell your soul. We do, however, archive it indefinitely for posterity. Should any platform memorialized here attempt an unsanctioned comeback, the Internet Graveyard reserves the right to update its tombstone to read 'undead' and adjust the Chip status accordingly.",
      },
      {
        heading: "Section 5.0: Limitation of Liability",
        body: "The Internet Graveyard is not liable for any nostalgia-induced distress, sudden urges to message an ex on a defunct platform, or existential dread arising from viewing the Tombstone Archive at 2 a.m.",
      },
    ],
  },
  {
    id: "privacy",
    label: "PRIVACY_POLICY",
    sections: [
      {
        heading: "Section 1.0: What We Collect",
        body: "We collect soul votes, search queries entered into terminal-style inputs, and the occasional cursor trail particle. We do not collect your actual soul, despite what Section 4.2 of the Terms of Service might imply.",
      },
      {
        heading: "Section 2.3: Data Retention",
        body: "All data submitted to the archive is retained indefinitely, in keeping with our mission of digital preservation. Like the platforms we memorialize, your data will likely outlive its original purpose.",
      },
      {
        heading: "Section 3.1: Cookies and Ghosts",
        body: "We use a small number of first-party cookies to remember your preferences. We do not use third-party tracking cookies, because frankly, most of the third parties that would have wanted your data are also dead.",
      },
      {
        heading: "Section 4.0: Your Rights",
        body: "You may request deletion of any personal data you submitted via the Submission Guide. Note that deletion requests are processed by the Archivist Review queue and may take up to 4,000 solar cycles, per the Void Mandate.",
      },
      {
        heading: "Section 5.2: Third-Party Links",
        body: "Some memorial pages link to the Wayback Machine or other external archives. We are not responsible for what you find there, including but not limited to your own deleted MySpace profile.",
      },
    ],
  },
  {
    id: "cookies",
    label: "COOKIE_MANIFEST",
    sections: [
      {
        heading: "Section 1.0: Essential Cookies",
        body: "These cookies keep the lights on in the Void &mdash; session state, theme preference, and the position of your cursor trail. Disabling these may cause the site to forget that you exist, which is thematically appropriate but functionally annoying.",
      },
      {
        heading: "Section 2.0: Analytics Cookies",
        body: "We use minimal, privacy-respecting analytics to understand which dead platforms you mourn the most. As of the last indexing, Vine remains the undisputed champion of digital grief.",
      },
      {
        heading: "Section 3.0: No Advertising Cookies",
        body: "The Internet Graveyard does not run advertising of any kind. There is no algorithm trying to sell you a resurrected version of the platform you just read an obituary for. We promise.",
      },
      {
        heading: "Section 4.1: Cookie Lifespan",
        body: "Cookies set by this site expire after 400 days, or when the underlying platform they were tracking dies &mdash; whichever comes first.",
      },
      {
        heading: "Section 5.0: Managing Cookies",
        body: "You may clear cookies at any time through your browser settings. Doing so will not erase your entry from the Tombstone Archive, should you ever appear in it.",
      },
    ],
  },
];

const LAST_INDEXED_DATE = "2026-06-01T00:00:00Z";

const DEFAULT_LEGAL_DOCUMENT: LegalDocument = LEGAL_DOCUMENTS[0]!;

/**
 * Tabbed legal document viewer: Chip-style tab buttons switch between
 * Terms of Service, Privacy Policy, and Cookie Manifest, each rendered as
 * a GlassCard of section headings and body copy.
 */
export function LegalArchiveTabs() {
  const [activeTab, setActiveTab] = useState<LegalTabId>("terms");

  const activeDocument = LEGAL_DOCUMENTS.find((doc) => doc.id === activeTab) ?? DEFAULT_LEGAL_DOCUMENT;

  return (
    <div>
      {/* Tab buttons */}
      <div className="mb-8 flex flex-wrap gap-2" role="tablist" aria-label="Legal documents">
        {LEGAL_DOCUMENTS.map((doc) => {
          const isActive = doc.id === activeTab;
          return (
            <button
              key={doc.id}
              type="button"
              role="tab"
              aria-selected={isActive ? "true" : "false"}
              onClick={() => setActiveTab(doc.id)}
              className={cn(
                "border px-4 py-2 font-mono text-label-mono uppercase tracking-widest transition-all duration-300 focus-ghost",
                isActive
                  ? "border-ghost-green bg-ghost-green text-void"
                  : "border-outline-variant text-on-surface-variant hover:border-ghost-green/40 hover:text-ghost-green",
              )}
            >
              {doc.label}
            </button>
          );
        })}
      </div>

      {/* Active document */}
      <GlassCard role="tabpanel" className="space-y-8">
        {activeDocument.sections.map((section) => (
          <div key={section.heading}>
            <h3 className="mb-2 font-display text-headline-md text-ghost-green">{section.heading}</h3>
            <p className="font-body text-body-md text-on-surface-variant">{section.body}</p>
          </div>
        ))}
      </GlassCard>

      {/* Footer note */}
      <p className="mt-8 font-mono text-label-caps uppercase tracking-widest text-on-surface-variant/50">
        Last indexed: {LAST_INDEXED_DATE}
      </p>
    </div>
  );
}
