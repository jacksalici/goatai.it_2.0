"use client";

import { domAnimation, LazyMotion, MotionConfig } from "motion/react";
import * as m from "motion/react-m";

/** Ease-out with a long, soft landing: elements arrive quickly and settle. */
export const EASE_OUT = [0.22, 1, 0.36, 1] as const;

/** Seconds between consecutive items of a sequence (hero lines, cards in a grid). */
const STEP = 0.08;

/**
 * Site-wide Motion setup. `LazyMotion strict` loads only the DOM animation
 * features and throws if a full `motion.*` component sneaks in, which keeps the
 * bundle small. `reducedMotion="user"` drops transforms when the visitor asks
 * the OS for reduced motion, keeping only opacity fades.
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}

/**
 * Fades and lifts its content into place the first time it scrolls into view.
 * `index` orders items of a sequence: each one starts `STEP` seconds after the
 * previous, so a row of cards cascades left to right.
 */
export function Reveal({
  children,
  className,
  index = 0,
}: {
  children: React.ReactNode;
  className?: string;
  index?: number;
}) {
  return (
    <m.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: EASE_OUT, delay: index * STEP }}
    >
      {children}
    </m.div>
  );
}
