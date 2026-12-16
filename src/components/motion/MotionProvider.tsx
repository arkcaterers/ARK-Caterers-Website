"use client";

import { MotionConfig, motion, useScroll, useSpring } from "motion/react";
import type { ReactNode } from "react";

/** Global motion settings + gold scroll-progress bar. Honours "reduce motion". */
export function MotionProvider({ children }: { children: ReactNode }) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        aria-hidden
        className="fixed inset-x-0 top-0 z-[80] h-[3px] origin-left bg-gradient-to-r from-gold-deep via-gold to-gold-light"
        style={{ scaleX }}
      />
      {children}
    </MotionConfig>
  );
}
