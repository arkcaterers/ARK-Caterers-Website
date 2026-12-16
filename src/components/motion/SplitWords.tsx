"use client";

import { motion } from "motion/react";
import { ease } from "./tokens";

type Props = {
  text: string;
  className?: string;
  delay?: number;
  /** animate on mount (hero) or when scrolled into view */
  trigger?: "mount" | "view";
  stagger?: number;
};

/** Reveals a line word by word, each word rising out of a mask. */
export function SplitWords({ text, className = "", delay = 0, trigger = "mount", stagger = 0.06 }: Props) {
  const words = text.split(" ");
  const anim = trigger === "mount" ? { animate: "show" } : { whileInView: "show", viewport: { once: true, margin: "0px 0px -10% 0px" } };
  return (
    <motion.span
      className={className}
      initial="hidden"
      {...anim}
      transition={{ staggerChildren: stagger, delayChildren: delay }}
    >
      <span className="sr-only">{text}</span>
      {words.map((w, i) => (
        <span key={i} aria-hidden className="inline-block overflow-hidden pb-[0.12em] align-bottom">
          <motion.span
            className="inline-block will-change-transform"
            variants={{
              hidden: { y: "110%", rotate: 4 },
              show: { y: "0%", rotate: 0, transition: { duration: 0.9, ease } },
            }}
          >
            {w}
            {i < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}
