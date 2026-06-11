import type { Metadata } from "next";
import { AdminReviewConsole } from "./AdminReviewConsole";

export const metadata: Metadata = {
  title: "Admin Review",
  description:
    "SYSTEM_LIVE: SESSION_0x89AB_LOGGED. Review the archival submission queue and classify incoming relics.",
};

export default function AdminReviewPage() {
  return (
    <section className="px-(--spacing-margin-mobile) pb-(--spacing-section-gap) md:px-(--spacing-margin-desktop)">
      <div className="mx-auto max-w-(--container-max)">
        <div className="mb-12 border-l-4 border-ghost-green py-2 pl-6">
          <div className="mb-2 flex items-center gap-3">
            <div className="h-3 w-3 animate-ping rounded-full bg-ghost-green" />
            <h2 className="font-mono text-label-mono uppercase tracking-widest text-ghost-green">
              SYSTEM_LIVE: SESSION_0x89AB_LOGGED
            </h2>
          </div>
          <p className="max-w-2xl font-mono text-on-surface-variant">
            &gt; Accessing archival submission queue. Total relics awaiting classification:{" "}
            <span className="text-ghost-green">124</span>. System priority:{" "}
            <span className="font-bold text-dead-purple-bright">RECLAMATION_PROTOCOL_ALPHA</span>.
          </p>
        </div>
        <AdminReviewConsole />
      </div>
    </section>
  );
}
