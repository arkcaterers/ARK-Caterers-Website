"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";
import { ease } from "./tokens";

type Props = {
  text: string;
  className?: string;
  /** seconds before the letters start rising in */
  delay?: number;
  /** resting and peak font weight (Playfair Display is variable 400–900) */
  rest?: number;
  peak?: number;
};

/**
 * Big headline whose letters swell in weight as the pointer passes over them.
 * When nobody is pointing (phones, or the mouse is away) a slow "breath"
 * sweeps across the line on its own, so the type always feels alive.
 */
export function KineticText({ text, className = "", delay = 0, rest = 500, peak = 900 }: Props) {
  const reduce = useReducedMotion();
  const wrap = useRef<HTMLSpanElement>(null);
  const letters = useRef<HTMLSpanElement[]>([]);

  useEffect(() => {
    const el = wrap.current;
    if (!el || reduce) return;
    const els = letters.current.filter(Boolean);
    const weights = els.map(() => rest);
    let pointer: { x: number; y: number } | null = null;
    let lastMove = 0;
    let raf = 0;
    let visible = true;
    const start = performance.now();

    const onMove = (e: PointerEvent) => {
      pointer = { x: e.clientX, y: e.clientY };
      lastMove = performance.now();
    };
    const onLeave = () => {
      pointer = null;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !raf) raf = requestAnimationFrame(tick);
    });
    io.observe(el);

    function tick(now: number) {
      raf = 0;
      if (!visible || !el) return;
      const box = el.getBoundingClientRect();
      const radius = Math.max(120, Math.min(300, box.height * 1.6));
      let px: number | null = null;
      let py = box.top + box.height / 2;

      const idle = !pointer || now - lastMove > 2600;
      if (!idle && pointer) {
        px = pointer.x;
        py = pointer.y;
      } else if (now - start > (delay + 1.4) * 1000) {
        // autonomous sweep: 2.6s across, 2.4s rest
        const cycle = 5000;
        const t = ((now - start) % cycle) / 2600;
        if (t <= 1) {
          const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
          px = box.left - radius * 0.5 + (box.width + radius) * eased;
        }
      }

      for (let i = 0; i < els.length; i++) {
        let target = rest;
        if (px !== null) {
          const r = els[i].getBoundingClientRect();
          const dx = r.left + r.width / 2 - px;
          const dy = (r.top + r.height / 2 - py) * 0.6;
          const d = Math.sqrt(dx * dx + dy * dy);
          const k = Math.max(0, 1 - d / radius);
          target = rest + (peak - rest) * (k * k * (3 - 2 * k));
        }
        weights[i] += (target - weights[i]) * 0.14;
        els[i].style.fontWeight = weights[i].toFixed(0);
      }
      raf = requestAnimationFrame(tick);
    }
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, [reduce, rest, peak, delay]);

  const words = text.split(" ");
  let n = 0;
  return (
    <span ref={wrap} className={className}>
      <span className="sr-only">{text}</span>
      {words.map((word, wi) => (
        <span key={wi} aria-hidden className="inline-block whitespace-nowrap">
          {Array.from(word).map((ch, ci) => {
            const idx = n++;
            return (
              <span key={ci} className="-mb-[0.24em] inline-block overflow-hidden pb-[0.3em] align-bottom">
                <motion.span
                  className="inline-block will-change-transform"
                  initial={{ y: "145%", rotate: 6 }}
                  animate={{ y: "0%", rotate: 0 }}
                  transition={{ duration: 1.1, ease, delay: delay + idx * 0.035 }}
                >
                  <span
                    ref={(node) => {
                      if (node) letters.current[idx] = node;
                    }}
                    className="inline-block"
                    style={{ fontWeight: rest }}
                  >
                    {ch}
                  </span>
                </motion.span>
              </span>
            );
          })}
          {wi < words.length - 1 ? <span className="inline-block w-[0.24em]" /> : null}
        </span>
      ))}
    </span>
  );
}
