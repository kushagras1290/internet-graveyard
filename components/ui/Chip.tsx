import { cn } from "@/lib/cn";

export type ChipStatus = "active" | "dead" | "stale" | "lost";

interface ChipProps {
  readonly status: ChipStatus;
  readonly label?: string;
  readonly className?: string;
}

const STATUS_CONFIG: Record<ChipStatus, { defaultLabel: string; classes: string }> = {
  active: {
    defaultLabel: "ACTIVE",
    classes: "border-ghost-green/20 bg-ghost-green/10 text-ghost-green",
  },
  dead: {
    defaultLabel: "DEAD",
    classes: "border-corrupted-red/20 bg-corrupted-red/10 text-corrupted-red line-through",
  },
  stale: {
    defaultLabel: "STALE",
    classes: "border-dead-purple/20 bg-dead-purple/10 text-dead-purple-bright",
  },
  lost: {
    defaultLabel: "LOST",
    classes: "border-outline-variant bg-surface-high text-on-surface-variant",
  },
};

/** Small rectangular status indicator. "Active" pulses with a live dot. */
export function Chip({ status, label, className }: ChipProps) {
  const config = STATUS_CONFIG[status];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 border px-2 py-1 font-mono text-[10px] uppercase tracking-wider",
        config.classes,
        className,
      )}
    >
      {status === "active" && (
        <span className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-ghost-green" />
      )}
      {label ?? config.defaultLabel}
    </span>
  );
}
