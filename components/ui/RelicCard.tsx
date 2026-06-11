"use client";

import { useRef, type MouseEvent, type ReactNode } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import Link from "next/link";
import { cn } from "@/lib/cn";

interface RelicCardProps {
  readonly hexId: string;
  readonly period: string;
  readonly title: string;
  readonly description: string;
  readonly href?: string;
  readonly children?: ReactNode;
  readonly className?: string;
  readonly transitionDelay?: number;
}

/**
 * The "Relic" card: semi-transparent surface, hex ID in the corner,
 * 3D mouse-tracked tilt, and a scroll-triggered reveal.
 */
export function RelicCard({
  hexId,
  period,
  title,
  description,
  href,
  children,
  className,
  transitionDelay = 0,
}: RelicCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  const rotateX = useSpring(useMotionValue(0), { stiffness: 200, damping: 20 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 200, damping: 20 });
  const scale = useSpring(useMotionValue(1), { stiffness: 200, damping: 20 });

  const transform = useTransform(
    [rotateX, rotateY, scale],
    ([x, y, s]) => `perspective(1000px) rotateX(${x}deg) rotateY(${y}deg) scale3d(${s}, ${s}, ${s})`,
  );

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const dx = x - rect.width / 2;
    const dy = y - rect.height / 2;
    rotateY.set(dx / 15);
    rotateX.set(-dy / 15);
    scale.set(1.02);
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
    scale.set(1);
  };

  const cardContent = (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transform, transformStyle: "preserve-3d" }}
      initial={{ opacity: 0, y: 100, rotateX: 20 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: transitionDelay }}
      className={cn(
        "group relative border border-ghost-green/10 bg-surface/40 p-8 backdrop-blur-2xl transition-colors duration-500 hover:border-ghost-green/40",
        className,
      )}
    >
      <div className="absolute right-4 top-4 font-mono text-[10px] text-ghost-green/40">
        ID: {hexId}
      </div>
      <div className="mb-12">
        <span className="font-mono text-label-mono text-ghost-green/60">{period}</span>
        <h3 className="mt-2 font-display text-headline-md text-ghost-green-bright">{title}</h3>
      </div>
      <p className="mb-12 font-body text-body-md text-on-surface-variant">{description}</p>
      {children}
    </motion.div>
  );

  if (href) {
    return (
      <Link href={href} className="block focus-ghost">
        {cardContent}
      </Link>
    );
  }

  return cardContent;
}
