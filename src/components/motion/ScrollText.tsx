"use client";

import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";

type Part = string | { text: string; accent: true };

function Word({ children, progress, range, accent }: { children: string; progress: MotionValue<number>; range: [number, number]; accent?: boolean }) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  const y = useTransform(progress, range, [6, 0]);
  return (
    <motion.span style={{ opacity, y }} className={`inline-block ${accent ? "font-display italic text-gold-deep" : ""}`}>
      {children}&nbsp;
    </motion.span>
  );
}

/** A paragraph that "reads itself": each word lights up as it scrolls through the screen. */
export function ScrollText({ parts, className = "" }: { parts: Part[]; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 88%", "end 50%"] });

  const words: { w: string; accent?: boolean }[] = [];
  for (const p of parts) {
    const text = typeof p === "string" ? p : p.text;
    const accent = typeof p !== "string";
    for (const w of text.split(/\s+/).filter(Boolean)) words.push({ w, accent });
  }
  const plain = words.map((x) => x.w).join(" ");

  return (
    <p ref={ref} className={className}>
      <span className="sr-only">{plain}</span>
      <span aria-hidden>
        {words.map(({ w, accent }, i) => (
          <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} accent={accent}>
            {w}
          </Word>
        ))}
      </span>
    </p>
  );
}
