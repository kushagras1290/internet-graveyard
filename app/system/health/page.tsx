import type { Metadata } from "next";
import { GlassCard } from "@/components/ui/GlassCard";
import { Chip, type ChipStatus } from "@/components/ui/Chip";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ActivityIcon } from "@/components/ui/icons";
import { cn } from "@/lib/cn";

export const metadata: Metadata = {
  title: "System Health",
  description:
    "Live diagnostic readout of The Internet Graveyard's core infrastructure — CPU load, void depth, entropy, and service uptime.",
};

type ThresholdLevel = "nominal" | "elevated" | "critical";

const THRESHOLD_COLORS: Record<ThresholdLevel, { fill: string; text: string }> = {
  nominal: { fill: "bg-ghost-green", text: "text-ghost-green" },
  elevated: { fill: "bg-dead-purple-bright", text: "text-dead-purple-bright" },
  critical: { fill: "bg-corrupted-red", text: "text-corrupted-red" },
};

interface SystemMetric {
  readonly id: string;
  readonly label: string;
  readonly value: string;
  readonly percent: number;
  readonly level: ThresholdLevel;
  readonly detail: string;
}

const SYSTEM_METRICS: readonly SystemMetric[] = [
  {
    id: "cpu-load",
    label: "CPU_LOAD",
    value: "68%",
    percent: 68,
    level: "elevated",
    detail: "8 reclamation threads active",
  },
  {
    id: "void-depth",
    label: "VOID_DEPTH",
    value: "42.8km",
    percent: 43,
    level: "nominal",
    detail: "probe holding steady",
  },
  {
    id: "entropy",
    label: "ENTROPY",
    value: "CRITICAL",
    percent: 91,
    level: "critical",
    detail: "decay rate exceeds containment",
  },
  {
    id: "active-connections",
    label: "ACTIVE_CONNECTIONS",
    value: "12,804",
    percent: 54,
    level: "nominal",
    detail: "ghost sessions included",
  },
  {
    id: "memory-leak-rate",
    label: "MEMORY_LEAK_RATE",
    value: "3.2 MB/s",
    percent: 76,
    level: "elevated",
    detail: "soul_buffer overflow risk",
  },
  {
    id: "ghost-processes",
    label: "GHOST_PROCESSES",
    value: "247",
    percent: 35,
    level: "nominal",
    detail: "lingering background relics",
  },
];

interface ServiceStatus {
  readonly id: string;
  readonly name: string;
  readonly status: ChipStatus;
  readonly uptime: string;
}

const SERVICE_STATUSES: readonly ServiceStatus[] = [
  { id: "archive-indexer", name: "ARCHIVE_INDEXER", status: "active", uptime: "UPTIME: 432d 12h" },
  { id: "soul-counter", name: "SOUL_COUNTER", status: "active", uptime: "UPTIME: 211d 04h" },
  { id: "scanline-daemon", name: "SCANLINE_DAEMON", status: "stale", uptime: "UPTIME: 6d 02h (degraded)" },
  { id: "ghostmail-relay", name: "GHOSTMAIL_RELAY", status: "dead", uptime: "DOWN: 3d 18h" },
  { id: "chaos-watchdog", name: "CHAOS_WATCHDOG", status: "active", uptime: "UPTIME: 89d 21h" },
  { id: "relic-ingestor", name: "RELIC_INGESTOR", status: "stale", uptime: "UPTIME: 14d 09h (throttled)" },
];

export default function SystemHealthPage() {
  return (
    <section className="px-(--spacing-margin-mobile) pb-(--spacing-section-gap) pt-12 md:px-(--spacing-margin-desktop)">
      <div className="mx-auto max-w-(--container-max)">
        {/* Hero */}
        <div className="mb-16 border-l-4 border-dead-purple-bright py-2 pl-6">
          <div className="mb-3 flex items-center gap-3">
            <span className="relative flex h-3 w-3">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-dead-purple-bright opacity-75" />
              <span className="relative inline-flex h-3 w-3 rounded-full bg-dead-purple-bright" />
            </span>
            <h1 className="font-mono text-label-mono uppercase tracking-widest text-dead-purple-bright">
              ALL_SYSTEMS: DEGRADED
            </h1>
          </div>
          <p className="max-w-2xl font-mono text-on-surface-variant">
            &gt; Containment is holding, but entropy levels remain in the{" "}
            <span className="font-bold text-corrupted-red">CRITICAL</span> band. Two services report{" "}
            <span className="text-dead-purple-bright">STALE</span> heartbeats and one has gone{" "}
            <span className="text-corrupted-red">DARK</span>. Reclamation engines continue operating at
            reduced throughput.
          </p>
        </div>

        {/* Metric tiles */}
        <SectionHeading eyebrow="Diagnostics" title="Core Telemetry" />
        <div className="-mt-12 mb-(--spacing-section-gap) grid grid-cols-1 gap-(--spacing-gutter) sm:grid-cols-2 lg:grid-cols-3">
          {SYSTEM_METRICS.map((metric) => {
            const colors = THRESHOLD_COLORS[metric.level];
            return (
              <GlassCard key={metric.id} className="flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-label-caps uppercase tracking-widest text-on-surface-variant">
                    {metric.label}
                  </span>
                  <ActivityIcon className={cn("h-5 w-5", colors.text)} />
                </div>
                <div className={cn("font-display text-headline-md", colors.text)}>{metric.value}</div>
                <div className="h-1.5 w-full bg-surface-high">
                  <div
                    className={cn("h-full transition-all duration-500", colors.fill)}
                    style={{ width: `${metric.percent}%` }}
                  />
                </div>
                <p className="font-mono text-xs text-on-surface-variant/70">&gt; {metric.detail}</p>
              </GlassCard>
            );
          })}
        </div>

        {/* Service status */}
        <SectionHeading eyebrow="Infrastructure" title="Service Status" />
        <div className="-mt-12 overflow-hidden border border-outline-variant/30 bg-surface-lowest">
          <div className="grid grid-cols-12 gap-4 border-b border-outline-variant/50 bg-surface-high px-6 py-4 font-mono text-xs uppercase tracking-widest text-on-surface-variant">
            <div className="col-span-6 sm:col-span-7">Service</div>
            <div className="col-span-3 sm:col-span-2">Status</div>
            <div className="col-span-3 text-right">Uptime</div>
          </div>
          <div className="divide-y divide-outline-variant/20">
            {SERVICE_STATUSES.map((service) => (
              <div
                key={service.id}
                className="grid grid-cols-12 items-center gap-4 px-6 py-5 transition-colors hover:bg-ghost-green/5"
              >
                <div className="col-span-6 font-mono text-sm text-on-surface sm:col-span-7">{service.name}</div>
                <div className="col-span-3 sm:col-span-2">
                  <Chip status={service.status} />
                </div>
                <div className="col-span-3 text-right font-mono text-xs tracking-tighter text-outline">
                  {service.uptime}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
