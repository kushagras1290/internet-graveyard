"use client";

import { useState, type InputHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

interface TerminalInputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "className" | "size"> {
  readonly className?: string;
  readonly containerClassName?: string;
}

/**
 * Terminal-style input: no side/bottom borders, 1px top border, prefixed
 * with a `>` that blinks like a cursor while focused.
 */
export function TerminalInput({ className, containerClassName, onFocus, onBlur, ...rest }: TerminalInputProps) {
  const [focused, setFocused] = useState(false);

  return (
    <div
      className={cn(
        "flex items-center gap-2 border-t border-outline-variant pt-2 font-mono text-label-mono text-ghost-green",
        containerClassName,
      )}
    >
      <span className={cn(focused && "blink-cursor")}>&gt;</span>
      <input
        {...rest}
        onFocus={(event) => {
          setFocused(true);
          onFocus?.(event);
        }}
        onBlur={(event) => {
          setFocused(false);
          onBlur?.(event);
        }}
        className={cn(
          "w-full border-none bg-transparent text-on-surface placeholder:text-ghost-green/20 focus:outline-none focus:ring-0",
          className,
        )}
      />
    </div>
  );
}
