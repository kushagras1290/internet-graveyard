import type { Metadata } from "next";
import { GlassCard } from "@/components/ui/GlassCard";
import { SubmissionForm } from "./SubmissionForm";

export const metadata: Metadata = {
  title: "Submission Guide",
  description:
    "Bury your own platform. Learn the submission protocol for adding a dead platform to the Internet Graveyard archive.",
};

interface ProtocolStep {
  readonly number: string;
  readonly title: string;
  readonly description: string;
}

const PROTOCOL_STEPS: readonly ProtocolStep[] = [
  {
    number: "01",
    title: "SUBMIT_RELIC_DATA",
    description:
      "Fill out the form below with the platform's name, lifespan, category, cause of death, and a eulogy. Tangible evidence (screenshots, Wayback links) strengthens your submission.",
  },
  {
    number: "02",
    title: "AUTOMATED_TRIAGE",
    description:
      "Our intake system performs an automated scan for duplicates, malware, and policy violations. Submissions that pass triage are queued for human review.",
  },
  {
    number: "03",
    title: "ARCHIVIST_REVIEW",
    description:
      "A Crypt Keeper reviews your submission in the Admin Review console, verifying dates, classification, and lore before approval or rejection.",
  },
  {
    number: "04",
    title: "PUBLISHED_TO_ARCHIVE",
    description:
      "Approved relics are canonized into the Tombstone Archive with a permanent memorial page, hex ID, and a place in the extinction timeline.",
  },
];

export default function SubmitPage() {
  return (
    <section className="px-(--spacing-margin-mobile) pb-(--spacing-section-gap) pt-12 md:px-(--spacing-margin-desktop)">
      <div className="mx-auto max-w-(--container-max)">
        {/* Hero */}
        <span className="mb-4 block font-mono text-label-mono uppercase tracking-[0.4em] text-ghost-green/60">
          COMMEMORATION_PORTAL
        </span>
        <h1 className="mb-8 max-w-4xl font-display text-headline-lg uppercase leading-[0.95] tracking-tighter text-on-surface md:text-display-lg">
          Bury Your Own <em className="text-ghost-green-bright italic">Platform</em>
        </h1>
        <p className="mb-16 max-w-2xl font-body text-body-lg text-on-surface-variant opacity-80">
          Do you hold the key to a forgotten realm? Help us preserve the digital ghosts of the
          past. Every submission passes through the protocol below before it earns a permanent
          place in the archive.
        </p>

        {/* Submission protocol */}
        <div className="mb-24">
          <h2 className="mb-8 font-mono text-label-caps uppercase tracking-widest text-on-surface-variant">
            Submission Protocol
          </h2>
          <div className="space-y-6">
            {PROTOCOL_STEPS.map((step, index) => (
              <div key={step.number}>
                <GlassCard className="flex flex-col gap-4 md:flex-row md:items-start md:gap-8">
                  <span className="font-display text-headline-lg text-ghost-green/40 md:text-display-lg">
                    {step.number}
                  </span>
                  <div>
                    <h3 className="mb-2 font-mono text-label-caps uppercase tracking-widest text-ghost-green">
                      {step.title}
                    </h3>
                    <p className="font-body text-body-md text-on-surface-variant">{step.description}</p>
                  </div>
                </GlassCard>
                {index < PROTOCOL_STEPS.length - 1 && <div className="separator-fade my-6" />}
              </div>
            ))}
          </div>
        </div>

        {/* Submission form */}
        <div>
          <h2 className="mb-8 font-mono text-label-caps uppercase tracking-widest text-on-surface-variant">
            Relic Submission Form
          </h2>
          <SubmissionForm />
        </div>
      </div>
    </section>
  );
}
