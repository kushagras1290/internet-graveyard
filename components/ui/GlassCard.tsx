import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

interface GlassCardProps extends Omit<HTMLAttributes<HTMLDivElement>, "className"> {
  readonly children: ReactNode;
  readonly className?: string;
  /** Apply the brutalist 45-degree corner cut. */
  readonly clipCorner?: boolean;
}

export function GlassCard({ children, className, clipCorner = false, ...rest }: GlassCardProps) {
  return (
    <div
      className={cn(
        "glass p-8 transition-colors duration-500",
        clipCorner && "clip-corner",
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
}
