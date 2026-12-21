"use client";

import { motion, useReducedMotion } from "motion/react";
import { useSyncExternalStore } from "react";
import { flushSync } from "react-dom";

const EVENT = "ark-theme";
type Theme = "light" | "dark";

function current(): Theme {
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}
function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  return () => window.removeEventListener(EVENT, cb);
}

function apply(theme: Theme) {
  const root = document.documentElement;
  root.classList.toggle("dark", theme === "dark");
  root.style.colorScheme = theme;
  try {
    localStorage.setItem("ark-theme", theme);
  } catch {}
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "dark" ? "#150A0D" : "#4A121D");
  window.dispatchEvent(new Event(EVENT));
}

/**
 * Light / dark switch. The new theme spreads out from the button as a growing
 * circle (View Transitions API); the icon morphs between sun and crescent moon.
 */
export function ThemeToggle({ className = "" }: { className?: string }) {
  const theme = useSyncExternalStore(subscribe, current, () => "light" as Theme);
  const reduce = useReducedMotion();
  const dark = theme === "dark";

  function toggle(e: React.MouseEvent<HTMLButtonElement>) {
    const next: Theme = dark ? "light" : "dark";
    const doc = document as Document & { startViewTransition?: (cb: () => void) => { ready: Promise<void> } };
    if (!doc.startViewTransition || reduce) {
      apply(next);
      return;
    }
    // reveal origin: the pointer, or the button centre for keyboard presses
    const r = e.currentTarget.getBoundingClientRect();
    const x = e.clientX || r.left + r.width / 2;
    const y = e.clientY || r.top + r.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    const t = doc.startViewTransition(() => {
      flushSync(() => apply(next));
    });
    t.ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 750, easing: "cubic-bezier(.76,0,.24,1)", pseudoElement: "::view-transition-new(root)" },
      );
    });
  }

  return (
    <motion.button
      type="button"
      onClick={toggle}
      whileTap={{ scale: 0.88 }}
      aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
      title={dark ? "Light theme" : "Dark theme"}
      className={`group relative flex h-[3.4rem] w-[3.4rem] shrink-0 items-center justify-center overflow-hidden rounded-full bg-ivory/80 text-maroon ring-1 ring-maroon/10 backdrop-blur-xl transition-shadow hover:shadow-[0_10px_30px_-12px_rgba(186,145,79,.8)] ${className}`}
    >
      {/* soft glow that swaps colour with the theme */}
      <motion.span
        aria-hidden
        className="absolute inset-1.5 rounded-full"
        animate={{ backgroundColor: dark ? "rgba(186,145,79,0.16)" : "rgba(186,145,79,0.0)" }}
        transition={{ duration: 0.6 }}
      />
      <motion.svg
        viewBox="0 0 24 24"
        className="relative h-[1.4rem] w-[1.4rem]"
        aria-hidden
        animate={{ rotate: dark ? -40 : 90 }}
        transition={{ type: "spring", stiffness: 180, damping: 16 }}
      >
        <mask id="ark-moon-mask">
          <rect width="24" height="24" fill="white" />
          <motion.circle
            r="7"
            fill="black"
            animate={{ cx: dark ? 17 : 30, cy: dark ? 7 : 0 }}
            transition={{ type: "spring", stiffness: 160, damping: 18 }}
          />
        </mask>
        <motion.circle
          cx="12"
          cy="12"
          fill="currentColor"
          mask="url(#ark-moon-mask)"
          animate={{ r: dark ? 8.5 : 4.6 }}
          transition={{ type: "spring", stiffness: 200, damping: 16 }}
          className={dark ? "text-gold" : ""}
        />
        <motion.g
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          animate={{ opacity: dark ? 0 : 1, scale: dark ? 0.4 : 1 }}
          style={{ originX: "12px", originY: "12px" }}
          transition={{ duration: 0.35 }}
        >
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
            <line key={a} x1="12" y1="2.2" x2="12" y2="4.4" transform={`rotate(${a} 12 12)`} />
          ))}
        </motion.g>
      </motion.svg>
      {/* tiny stars twinkle in at night */}
      {[
        { l: "26%", t: "28%", d: 0.15 },
        { l: "70%", t: "68%", d: 0.3 },
      ].map((st, i) => (
        <motion.span
          key={i}
          aria-hidden
          className="absolute h-1 w-1 rounded-full bg-gold"
          style={{ left: st.l, top: st.t }}
          animate={{ scale: dark ? [0, 1.4, 1] : 0, opacity: dark ? 1 : 0 }}
          transition={{ delay: dark ? st.d : 0, duration: 0.5 }}
        />
      ))}
    </motion.button>
  );
}
