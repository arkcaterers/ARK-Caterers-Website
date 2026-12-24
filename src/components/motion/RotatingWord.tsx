"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { ease } from "./tokens";

/**
 * Cycles through words. The outgoing word lifts away while the new one rises
 * in letter by letter. Both words share one grid cell inside a single, padded
 * mask, so italic letters are never clipped and nothing jumps between lines.
 */
export function RotatingWord({
  words,
  className = "",
  interval = 2600,
  startDelay = 0,
}: {
  words: string[];
  className?: string;
  interval?: number;
  startDelay?: number;
}) {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);

  useEffect(() => {
    if (reduce) return;
    let id: ReturnType<typeof setInterval> | undefined;
    const t = setTimeout(() => {
      id = setInterval(() => {
        if (!document.hidden) setI((v) => (v + 1) % words.length);
      }, interval);
    }, startDelay * 1000);
    return () => {
      clearTimeout(t);
      if (id) clearInterval(id);
    };
  }, [reduce, interval, startDelay, words.length]);

  const word = words[i];
  return (
    <span className={`relative inline-grid overflow-hidden -mb-[0.3em] -mt-[0.1em] pb-[0.3em] pt-[0.1em] -ml-[0.04em] pl-[0.04em] pr-[0.14em] ${className}`}>
      <span className="sr-only">{words[0]}</span>
      <AnimatePresence initial={false}>
        <motion.span
          key={word}
          aria-hidden
          className="col-start-1 row-start-1 inline-flex whitespace-nowrap"
          exit={{ transition: { staggerChildren: 0.018 } }}
        >
          {Array.from(word).map((ch, k) => (
            <motion.span
              key={k}
              className="inline-block will-change-transform"
              initial={{ y: "105%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1, transition: { duration: 0.75, ease, delay: 0.12 + k * 0.035 } }}
              exit={{ y: "-105%", opacity: 0, transition: { duration: 0.45, ease: [0.4, 0, 1, 1], delay: k * 0.018 } }}
            >
              {ch}
            </motion.span>
          ))}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
