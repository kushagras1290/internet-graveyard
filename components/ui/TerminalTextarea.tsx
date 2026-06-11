"use client";

import { forwardRef, useState, type TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

interface TerminalTextareaProps
  extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "className"> {
  readonly className?: string;
  readonly containerClassName?: string;
}

/**
 * Multi-line counterpart to TerminalInput: no side/bottom borders, 1px top
 * border, prefixed with a `>` that blinks like a cursor while focused.
 */
export const TerminalTextarea = forwardRef<HTMLTextAreaElement, TerminalTextareaProps>(
  function TerminalTextarea({ className, containerClassName, onFocus, onBlur, ...rest }, ref) {
    const [focused, setFocused] = useState(false);

    return (
      <div
        className={cn(
          "flex items-start gap-2 border-t border-outline-variant pt-3 font-mono text-label-mono text-ghost-green",
          containerClassName,
        )}
      >
        <span className={cn("pt-0.5", focused && "blink-cursor")}>&gt;</span>
        <textarea
          ref={ref}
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
            "w-full resize-none border-none bg-transparent text-on-surface placeholder:text-ghost-green/20 focus:outline-none focus:ring-0",
            className,
          )}
        />
      </div>
    );
  },
);
