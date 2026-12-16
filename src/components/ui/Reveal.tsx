"use client";

import { motion } from "motion/react";
import type { CSSProperties, ReactNode } from "react";
import { ease } from "@/components/motion/tokens";

const tags = {
  div: motion.div,
  li: motion.li,
  figure: motion.figure,
  section: motion.section,
  span: motion.span,
  p: motion.p,
} as const;

type Variant = "up" | "left" | "right" | "scale" | "blur";

const from: Record<Variant, Record<string, number | string>> = {
  up: { opacity: 0, y: 32 },
  left: { opacity: 0, x: -40 },
  right: { opacity: 0, x: 40 },
  scale: { opacity: 0, scale: 0.94 },
  blur: { opacity: 0, y: 16, filter: "blur(10px)" },
};

type Props = {
  children: ReactNode;
  as?: keyof typeof tags;
  delay?: number;
  className?: string;
  variant?: Variant;
  style?: CSSProperties;
};

/** Brand entrance: content rises and fades in once, when scrolled into view. */
export function Reveal({ children, as = "div", delay = 0, className = "", variant = "up", style }: Props) {
  const M = tags[as];
  return (
    <M
      className={className}
      style={style}
      initial={from[variant]}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.9, ease, delay: delay / 1000 }}
    >
      {children}
    </M>
  );
}

/** Container that staggers its <StaggerItem> children. */
export function Stagger({
  children,
  className = "",
  as = "div",
  gap = 0.08,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  as?: keyof typeof tags;
  gap?: number;
  delay?: number;
}) {
  const M = tags[as];
  return (
    <M
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ staggerChildren: gap, delayChildren: delay }}
    >
      {children}
    </M>
  );
}

export function StaggerItem({ children, className = "", as = "div" }: { children: ReactNode; className?: string; as?: keyof typeof tags }) {
  const M = tags[as];
  return (
    <M
      className={className}
      variants={{
        hidden: { opacity: 0, y: 30 },
        show: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
      }}
    >
      {children}
    </M>
  );
}
