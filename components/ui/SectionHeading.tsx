import { cn } from "@/lib/cn";

interface SectionHeadingProps {
  readonly eyebrow?: string;
  readonly title: string;
  readonly className?: string;
  readonly align?: "left" | "center";
}

export function SectionHeading({ eyebrow, title, className, align = "left" }: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "mb-24 flex flex-col",
        align === "center" ? "items-center text-center" : "items-start",
        className,
      )}
    >
      {eyebrow && (
        <span className="mb-2 font-mono text-label-mono uppercase tracking-[0.4em] text-ghost-green/60">
          {eyebrow}
        </span>
      )}
      <h2 className="font-display text-headline-lg uppercase text-ghost-green">{title}</h2>
      <div className="mt-4 h-1 w-24 bg-ghost-green" />
    </div>
  );
}
