import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

export type ButtonVariant = "primary" | "ghost" | "danger";

interface SharedProps {
  readonly variant?: ButtonVariant;
  readonly className?: string;
  readonly children: ReactNode;
}

interface ButtonAsButton
  extends SharedProps,
    Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children"> {
  readonly href?: undefined;
}

interface ButtonAsLink extends SharedProps {
  readonly href: string;
  readonly target?: string;
  readonly rel?: string;
}

export type ButtonProps = ButtonAsButton | ButtonAsLink;

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "border border-ghost-green text-ghost-green hover:bg-ghost-green hover:text-void hover:glow-green",
  ghost:
    "border border-transparent bg-surface-high text-on-surface-variant hover:text-ghost-green hover:border-ghost-green/20",
  danger:
    "border border-corrupted-red text-corrupted-red hover:bg-corrupted-red hover:text-void hover:glow-red",
};

const BASE_CLASSES =
  "inline-flex items-center justify-center gap-2 px-8 py-3 font-mono text-label-mono uppercase tracking-widest transition-all duration-500 focus-ghost disabled:opacity-40 disabled:pointer-events-none";

export function Button(props: ButtonProps) {
  const { variant = "primary", className, children } = props;
  const classes = cn(BASE_CLASSES, VARIANT_CLASSES[variant], className);

  if ("href" in props && props.href) {
    return (
      <Link href={props.href} target={props.target} rel={props.rel} className={classes}>
        {children}
      </Link>
    );
  }

  const buttonProps = props as ButtonAsButton;
  return (
    <button {...buttonProps} className={classes}>
      {children}
    </button>
  );
}
