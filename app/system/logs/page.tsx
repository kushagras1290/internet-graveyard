import type { Metadata } from "next";
import { SystemLogViewer } from "./SystemLogViewer";

export const metadata: Metadata = {
  title: "System Logs",
  description:
    "A scrollable, filterable stream of telemetry from The Internet Graveyard's daemons, indexers, and watchdogs.",
};

export default function SystemLogsPage() {
  return (
    <section className="px-(--spacing-margin-mobile) pb-(--spacing-section-gap) pt-12 md:px-(--spacing-margin-desktop)">
      <div className="mx-auto max-w-(--container-max)">
        <div className="mb-12 border-l-4 border-ghost-green py-2 pl-6">
          <div className="mb-2 flex items-center gap-3">
            <div className="h-3 w-3 animate-pulse rounded-full bg-ghost-green" />
            <h1 className="font-mono text-label-mono uppercase tracking-widest text-ghost-green">
              SYSTEM_LOGS // LIVE_STREAM
            </h1>
          </div>
          <p className="max-w-2xl font-mono text-on-surface-variant">
            &gt; Tailing telemetry from every daemon currently running in the void. Filter by severity or
            search for a specific relic, hex address, or service name.
          </p>
        </div>
        <SystemLogViewer />
      </div>
    </section>
  );
}
