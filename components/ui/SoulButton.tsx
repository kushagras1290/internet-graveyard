"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";
import { formatCount } from "@/lib/format";
import { HeartIcon, SparkleIcon } from "@/components/ui/icons";

const SOUL_PARTICLE_COUNT = 5;
const SOUL_LIFETIME_MS = 1600;

interface SoulButtonProps {
  readonly count: number;
  readonly className?: string;
}

interface SoulParticle {
  readonly id: number;
  readonly offset: number;
  readonly delay: number;
}

let soulIdCounter = 0;

/**
 * "Favorite" / upvote control. Clicking toggles the active state and
 * launches a short-lived burst of ascending soul particles.
 */
export function SoulButton({ count, className }: SoulButtonProps) {
  const [active, setActive] = useState(false);
  const [souls, setSouls] = useState<readonly SoulParticle[]>([]);

  const displayCount = active ? count + 1 : count;

  const handleClick = () => {
    setActive((prev) => !prev);

    const burst: SoulParticle[] = Array.from({ length: SOUL_PARTICLE_COUNT }, () => ({
      id: soulIdCounter++,
      offset: Math.random() * 40 - 20,
      delay: Math.random() * 0.5,
    }));
    setSouls((prev) => [...prev, ...burst]);

    const burstIds = new Set(burst.map((soul) => soul.id));
    setTimeout(() => {
      setSouls((prev) => prev.filter((soul) => !burstIds.has(soul.id)));
    }, SOUL_LIFETIME_MS);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-pressed={active}
      aria-label={active ? "Remove from favorites" : "Add to favorites"}
      className={cn("group relative flex flex-col items-center focus-ghost", className)}
    >
      <HeartIcon
        className={cn(
          "h-5 w-5 transition-transform duration-300 group-hover:scale-125",
          active ? "fill-ghost-green text-ghost-green" : "fill-none text-ghost-green",
        )}
      />
      <span className="mt-1 font-mono text-[10px] text-ghost-green">{formatCount(displayCount)}</span>
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center" aria-hidden="true">
        {souls.map((soul) => (
          <SparkleIcon
            key={soul.id}
            className="soul-particle absolute h-3 w-3"
            style={{ left: `${soul.offset}px`, animationDelay: `${soul.delay}s` }}
          />
        ))}
      </div>
    </button>
  );
}
