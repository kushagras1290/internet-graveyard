"use client";

import { useEffect, useRef } from "react";

const SPAWN_INTERVAL_MS = 40;
const PARTICLE_LIFETIME_MS = 900;

/**
 * Spawns small ghost-green "soul" particles that drift up and fade out as
 * the cursor moves — a playful trail for desktop pointer devices only.
 * Disabled for touch devices and when the user prefers reduced motion.
 */
export function CursorTrail() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    if (prefersReducedMotion || !isFinePointer) return;

    let lastSpawn = 0;

    function handleMouseMove(event: MouseEvent) {
      const now = performance.now();
      if (now - lastSpawn < SPAWN_INTERVAL_MS) return;
      lastSpawn = now;

      const particle = document.createElement("div");
      particle.className = "ghost-cursor-particle";
      particle.style.left = `${event.clientX}px`;
      particle.style.top = `${event.clientY}px`;
      container?.appendChild(particle);

      const drift = 20 + Math.random() * 30;
      requestAnimationFrame(() => {
        particle.style.transform = `translate(-50%, calc(-50% - ${drift}px)) scale(0.2)`;
        particle.style.opacity = "0";
      });

      setTimeout(() => particle.remove(), PARTICLE_LIFETIME_MS);
    }

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      container.replaceChildren();
    };
  }, []);

  return <div ref={containerRef} className="pointer-events-none fixed inset-0 z-[10000]" aria-hidden="true" />;
}
