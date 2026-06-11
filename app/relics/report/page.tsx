import type { Metadata } from "next";
import { RelicReportForm } from "./RelicReportForm";

export const metadata: Metadata = {
  title: "Relic Report",
  description:
    "Report a newly-discovered dead platform or digital relic for archival. File a condition report and queue it for archivist review.",
};

export default function RelicReportPage() {
  return (
    <section className="px-(--spacing-margin-mobile) pb-(--spacing-section-gap) pt-12 md:px-(--spacing-margin-desktop)">
      <div className="mx-auto max-w-(--container-max)">
        <span className="mb-4 block font-mono text-label-mono uppercase tracking-[0.4em] text-ghost-green/60">
          ARCHIVAL_INTAKE: 0x5521
        </span>
        <h1
          className="glitch-text mb-8 max-w-4xl font-display text-headline-lg uppercase leading-[0.95] tracking-tighter text-on-surface md:text-display-lg"
          data-text="RELIC REPORT"
        >
          Relic <em className="text-ghost-green-bright italic">Report</em>
        </h1>
        <p className="mb-16 max-w-2xl font-body text-body-lg text-on-surface-variant opacity-80">
          Found a platform that didn&apos;t make it into the archive yet? File a condition
          report below. Every submission is queued for review by the archivist team before
          it&apos;s added to the permanent record.
        </p>
        <RelicReportForm />
      </div>
    </section>
  );
}
