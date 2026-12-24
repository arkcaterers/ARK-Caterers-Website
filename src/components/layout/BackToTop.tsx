"use client";

import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring } from "motion/react";
import { useState } from "react";
import { ArrowUp } from "lucide-react";
import { smoothScrollTo } from "@/components/motion/SmoothScroll";

/**
 * Round "back to top" button. Appears after scrolling down a bit; the gold
 * ring around it fills up as you read further down the page.
 */
export function BackToTop() {
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });
  const [show, setShow] = useState(false);
  const reduce = useReducedMotion();

  useMotionValueEvent(scrollY, "change", (y) => setShow(y > 600));

  return (
    <AnimatePresence>
      {show ? (
        <motion.button
          type="button"
          aria-label="Back to top"
          onClick={() => smoothScrollTo(0, { immediate: !!reduce })}
          initial={{ opacity: 0, scale: 0.6, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 20 }}
          transition={{ type: "spring", stiffness: 380, damping: 26 }}
          whileHover={{ y: -3 }}
          whileTap={{ scale: 0.9 }}
          className="group fixed bottom-[5.5rem] right-4 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-maroon text-gold shadow-[0_14px_34px_-12px_rgba(0,0,0,.6)] lg:bottom-28 lg:right-8 lg:h-14 lg:w-14"
        >
          {/* scroll-progress ring */}
          <svg viewBox="0 0 48 48" className="absolute inset-0 h-full w-full -rotate-90" aria-hidden>
            <circle cx="24" cy="24" r="22" fill="none" stroke="rgba(212,168,75,.25)" strokeWidth="2" />
            <motion.circle
              cx="24"
              cy="24"
              r="22"
              fill="none"
              stroke="var(--color-gold)"
              strokeWidth="2"
              strokeLinecap="round"
              style={{ pathLength: progress }}
            />
          </svg>
          <ArrowUp className="relative h-5 w-5 transition-transform duration-300 group-hover:-translate-y-0.5" aria-hidden />
        </motion.button>
      ) : null}
    </AnimatePresence>
  );
}
