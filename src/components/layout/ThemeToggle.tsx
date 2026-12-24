"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check, Moon, Sun } from "lucide-react";
import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { flushSync } from "react-dom";
import { useSite } from "@/components/SiteProvider";
import { ease } from "@/components/motion/tokens";

const EVENT = "ark-theme";
type Mode = "light" | "dark";
type Palette = "black" | "maroon";
type Look = `${Palette}-${Mode}`;

/** Each palette opens in the mode it was designed for. */
const palettes: { id: Palette; name: string; mode: Mode; base: string; gold: string }[] = [
  { id: "black", name: "Black & Gold", mode: "dark", base: "#0c0b0a", gold: "#d4a84b" },
  { id: "maroon", name: "Maroon & Gold", mode: "light", base: "#4a121d", gold: "#ba914f" },
];
const modes = [
  { id: "light", name: "Light", Icon: Sun },
  { id: "dark", name: "Dark", Icon: Moon },
] as const;

function current(): Look {
  const root = document.documentElement;
  return `${root.dataset.palette === "maroon" ? "maroon" : "black"}-${root.classList.contains("dark") ? "dark" : "light"}`;
}
function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  return () => window.removeEventListener(EVENT, cb);
}

function apply(palette: Palette, mode: Mode) {
  const root = document.documentElement;
  root.classList.toggle("dark", mode === "dark");
  root.style.colorScheme = mode;
  if (palette === "maroon") root.dataset.palette = "maroon";
  else delete root.dataset.palette;
  try {
    localStorage.setItem("ark-theme-v2", mode);
    localStorage.setItem("ark-palette", palette);
  } catch {}
  window.dispatchEvent(new Event(EVENT));
}

/**
 * Theme button and panel: Black & Gold or Maroon & Gold, each in light or dark.
 * The new look spreads out from the pressed option as a growing circle (View
 * Transitions API); the icon morphs between sun and crescent moon.
 */
export function ThemeToggle({ className = "" }: { className?: string }) {
  const { colors } = useSite();
  const look = useSyncExternalStore(subscribe, current, () => "black-dark" as Look);
  const [palette, mode] = look.split("-") as [Palette, Mode];
  const reduce = useReducedMotion();
  const dark = mode === "dark";
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const id = useId();

  // The browser bar on phones follows the palette.
  useEffect(() => {
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", palette === "maroon" ? "#4a121d" : colors.maroon);
  }, [palette, colors.maroon]);

  useEffect(() => {
    if (!open) return;
    const outside = (e: PointerEvent) => {
      if (!wrap.current?.contains(e.target as Node)) setOpen(false);
    };
    const key = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      trigger.current?.focus();
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", key);
    };
  }, [open]);

  function choose(e: React.MouseEvent<HTMLButtonElement>, nextPalette: Palette, nextMode: Mode) {
    if (nextPalette === palette && nextMode === mode) return;
    const doc = document as Document & { startViewTransition?: (cb: () => void) => { ready: Promise<void> } };
    if (!doc.startViewTransition || reduce) {
      apply(nextPalette, nextMode);
      return;
    }
    // reveal origin: the pointer, or the button centre for keyboard presses
    const r = e.currentTarget.getBoundingClientRect();
    const x = e.clientX || r.left + r.width / 2;
    const y = e.clientY || r.top + r.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    const t = doc.startViewTransition(() => {
      flushSync(() => apply(nextPalette, nextMode));
    });
    t.ready.then(
      () => {
        document.documentElement.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          { duration: 750, easing: "cubic-bezier(.76,0,.24,1)", pseudoElement: "::view-transition-new(root)" },
        );
      },
      () => {}, // a quick second press skips the first reveal
    );
  }

  return (
    <div ref={wrap} className={`relative shrink-0 ${className}`}>
    <motion.button
      ref={trigger}
      type="button"
      onClick={() => setOpen((v) => !v)}
      whileTap={{ scale: 0.88 }}
      aria-label="Choose theme"
      aria-expanded={open}
      aria-controls={id}
      title="Choose theme"
      className="group relative flex h-[3.4rem] w-[3.4rem] items-center justify-center overflow-hidden rounded-full bg-ivory/80 text-maroon ring-1 ring-maroon/10 backdrop-blur-xl transition-shadow hover:shadow-[0_10px_30px_-12px_rgba(212,168,75,.8)]"
    >
      {/* soft glow that swaps colour with the theme */}
      <motion.span
        aria-hidden
        className="absolute inset-1.5 rounded-full"
        animate={{ backgroundColor: dark ? "rgba(212,168,75,0.16)" : "rgba(212,168,75,0.0)" }}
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

      <AnimatePresence>
        {open ? (
          <motion.div
            id={id}
            role="group"
            aria-label="Theme"
            initial={{ opacity: 0, y: -8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.96 }}
            transition={{ duration: 0.25, ease }}
            className="absolute right-0 top-[calc(100%+0.6rem)] w-[15.5rem] origin-top-right rounded-3xl bg-cream p-3 text-maroon shadow-[0_30px_60px_-24px_rgba(0,0,0,.6)] ring-1 ring-gold/40"
          >
            {palettes.map((p) => {
              const on = p.id === palette;
              return (
                <button
                  key={p.id}
                  type="button"
                  aria-pressed={on}
                  onClick={(e) => (on ? undefined : choose(e, p.id, p.mode))}
                  className={`flex min-h-14 w-full items-center gap-3 rounded-2xl px-3 text-left text-sm font-bold transition-colors ${on ? "bg-gold/15" : "hover:bg-gold/10"}`}
                >
                  <span
                    aria-hidden
                    className="h-8 w-8 shrink-0 rounded-full ring-1 ring-gold/60"
                    style={{ background: `linear-gradient(135deg, ${p.base} 50%, ${p.gold} 50%)` }}
                  />
                  <span className="flex-1">{p.name}</span>
                  {on ? <Check className="h-4 w-4 text-gold-deep" aria-hidden /> : null}
                </button>
              );
            })}
            <div className="mt-2 grid grid-cols-2 gap-1 border-t border-maroon/10 pt-3">
              {modes.map(({ id: m, name, Icon }) => {
                const on = m === mode;
                return (
                  <button
                    key={m}
                    type="button"
                    aria-pressed={on}
                    onClick={(e) => choose(e, palette, m)}
                    className={`flex h-11 items-center justify-center gap-2 rounded-xl text-sm font-bold transition-colors ${on ? "bg-gold text-maroon-950" : "hover:bg-gold/10"}`}
                  >
                    <Icon className="h-4 w-4" aria-hidden />
                    {name}
                  </button>
                );
              })}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
