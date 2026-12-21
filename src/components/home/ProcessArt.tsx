"use client";

import { motion, useReducedMotion, type Transition } from "motion/react";
import type { ReactNode } from "react";

/**
 * Line illustrations for the four "How it works" steps, drawn in the brand
 * style: fine strokes in the card's ink colour with heritage-gold accents.
 * Strokes draw themselves in when the card scrolls into view; small details
 * (chat dots, steam, sparkles) keep moving gently afterwards.
 */

const view = { once: true, margin: "0px 0px -15% 0px" } as const;

const pop = (delay: number): Transition => ({ type: "spring", stiffness: 320, damping: 16, delay });

function Frame({ children, label }: { children: ReactNode; label: string }) {
  return (
    <svg
      viewBox="0 0 220 160"
      role="img"
      aria-label={label}
      className="h-full w-auto max-w-full overflow-visible"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  );
}

/* motion shapes that draw themselves */
const P = (props: React.ComponentProps<typeof motion.path> & { delay?: number; dur?: number }) => {
  const { delay = 0, dur = 1.1, ...rest } = props;
  return (
    <motion.path
      {...rest}
      initial={{ pathLength: 0, opacity: 0 }}
      whileInView={{ pathLength: 1, opacity: 1 }}
      viewport={view}
      transition={{ pathLength: { duration: dur, ease: [0.65, 0, 0.35, 1], delay }, opacity: { duration: 0.2, delay } }}
    />
  );
};

/* 1 · Tell us about your event: phone, chat and a marked date */
function Chat({ accent }: { accent: string }) {
  const reduce = useReducedMotion();
  return (
    <Frame label="Phone with a chat to ARK and a date marked on a calendar">
      <P d="M46 18h58a12 12 0 0 1 12 12v100a12 12 0 0 1-12 12H46a12 12 0 0 1-12-12V30a12 12 0 0 1 12-12z" />
      <P d="M64 28h22" delay={0.3} />
      <P d="M44 44h40a7 7 0 0 1 0 14H44a7 7 0 0 1 0-14z" delay={0.45} dur={0.7} />
      <motion.rect
        x="58" y="66" width="46" height="14" rx="7" fill={accent} stroke="none"
        initial={{ scaleX: 0, opacity: 0 }} whileInView={{ scaleX: 1, opacity: 1 }} viewport={view}
        style={{ originX: 1 }} transition={pop(0.8)}
      />
      <P d="M44 88h26a7 7 0 0 1 0 14H44a7 7 0 0 1 0-14z" delay={0.95} dur={0.6} />
      <P d="M68 130h14" delay={0.5} />

      {/* outer chat bubble with typing dots */}
      <P d="M134 22h58a12 12 0 0 1 12 12v18a12 12 0 0 1-12 12h-34l-14 12V64h-10a12 12 0 0 1-12-12V34a12 12 0 0 1 12-12z" delay={0.6} />
      {[150, 163, 176].map((cx, i) => (
        <motion.circle
          key={cx} cx={cx} cy="43" r="3.4" fill={accent} stroke="none"
          initial={{ opacity: 0, y: 0 }}
          whileInView={reduce ? { opacity: 1 } : { opacity: 1, y: [0, -4, 0] }}
          viewport={{ once: false }}
          transition={{ opacity: { delay: 1.2 + i * 0.1 }, y: { duration: 1, repeat: Infinity, delay: 1.3 + i * 0.15, ease: "easeInOut" } }}
        />
      ))}

      {/* calendar */}
      <P d="M144 92h44a8 8 0 0 1 8 8v36a8 8 0 0 1-8 8h-44a8 8 0 0 1-8-8v-36a8 8 0 0 1 8-8z" delay={0.9} />
      <P d="M136 106h60M152 86v12M180 86v12" delay={1.1} dur={0.6} />
      {[150, 162].map((x) => [118, 130].map((y) => <P key={`${x}${y}`} d={`M${x} ${y}h2`} delay={1.3} dur={0.2} />))}
      <motion.circle
        cx="180" cy="124" r="8" fill={accent} stroke="none"
        initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={view} transition={pop(1.5)}
      />
    </Frame>
  );
}

/* 2 · Plan the menu together: menu card with ticks, banana leaf and pen */
function MenuPlan({ accent }: { accent: string }) {
  const rows = [52, 74, 96, 118];
  return (
    <Frame label="A menu card being ticked off beside a banana leaf">
      <P d="M40 14h68a10 10 0 0 1 10 10v116a10 10 0 0 1-10 10H40a10 10 0 0 1-10-10V24a10 10 0 0 1 10-10z" />
      <P d="M48 32h52" delay={0.3} dur={0.5} />
      {rows.map((y, i) => (
        <g key={y}>
          <P d={`M45 ${y - 5}h10v10H45z`} delay={0.45 + i * 0.12} dur={0.4} />
          <P d={`M63 ${y}h${i % 2 ? 30 : 40}`} delay={0.55 + i * 0.12} dur={0.4} />
          {i < 3 ? (
            <motion.path
              d={`M46 ${y}l3.5 3.5 7-8`} stroke={accent} strokeWidth={2.6}
              initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={view}
              transition={{ duration: 0.35, delay: 1.3 + i * 0.25 }}
            />
          ) : null}
        </g>
      ))}

      {/* banana leaf */}
      <motion.path
        d="M128 136C136 86 168 48 206 26c-2 46-26 94-78 110z" fill={accent} fillOpacity={0.18} stroke={accent}
        initial={{ pathLength: 0, opacity: 0 }} whileInView={{ pathLength: 1, opacity: 1 }} viewport={view}
        transition={{ duration: 1.3, delay: 0.5, ease: [0.65, 0, 0.35, 1] }}
      />
      <P d="M128 136C152 104 176 70 206 26" delay={0.9} stroke={accent} />
      <P d="M146 108l16 2M156 92l18 0M166 76l16-3M176 60l14-5" delay={1.2} dur={0.6} stroke={accent} />

      {/* pen */}
      <motion.g
        initial={{ x: 18, y: -18, opacity: 0 }} whileInView={{ x: 0, y: 0, opacity: 1 }} viewport={view}
        transition={{ duration: 0.8, delay: 1.1, ease: [0.22, 1, 0.36, 1] }}
      >
        <path d="M96 150l4-12 34-34 8 8-34 34z" />
        <path d="M126 112l8 8" />
      </motion.g>
    </Frame>
  );
}

/* 3 · Confirm your date: calendar with a ticked date and sparkles */
function Confirm({ accent, tick }: { accent: string; tick: string }) {
  const reduce = useReducedMotion();
  const dots = [];
  for (let r = 0; r < 3; r++) for (let c = 0; c < 5; c++) if (!(r === 2 && c === 3)) dots.push([70 + c * 20, 78 + r * 20]);
  return (
    <Frame label="A calendar with the booking date confirmed">
      <P d="M64 26h92a14 14 0 0 1 14 14v94a14 14 0 0 1-14 14H64a14 14 0 0 1-14-14V40a14 14 0 0 1 14-14z" />
      <P d="M50 56h120" delay={0.35} dur={0.6} />
      <P d="M82 16v20M138 16v20" delay={0.5} dur={0.4} />
      {dots.map(([x, y], i) => (
        <P key={i} d={`M${x - 2} ${y}h4`} delay={0.6 + i * 0.03} dur={0.2} />
      ))}
      <motion.circle
        cx="130" cy="118" r="15" fill={accent} stroke="none"
        initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={view} transition={pop(1.2)}
      />
      <motion.path
        d="M123 118l5 5 9-10" stroke={tick} strokeWidth={2.8}
        initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={view}
        transition={{ duration: 0.4, delay: 1.5 }}
      />
      {/* sparkles */}
      {[
        { x: 186, y: 34, s: 1, d: 1.6 },
        { x: 30, y: 112, s: 0.8, d: 1.8 },
        { x: 188, y: 84, s: 0.6, d: 2 },
      ].map((sp, i) => (
        <motion.path
          key={i}
          d={`M${sp.x} ${sp.y - 9 * sp.s}q${1.5 * sp.s} ${7.5 * sp.s} ${9 * sp.s} ${9 * sp.s}q${-7.5 * sp.s} ${1.5 * sp.s} ${-9 * sp.s} ${9 * sp.s}q${-1.5 * sp.s} ${-7.5 * sp.s} ${-9 * sp.s} ${-9 * sp.s}q${7.5 * sp.s} ${-1.5 * sp.s} ${9 * sp.s} ${-9 * sp.s}z`}
          fill={accent} stroke="none"
          initial={{ scale: 0, opacity: 0 }}
          whileInView={reduce ? { scale: 1, opacity: 1 } : { scale: [0, 1.2, 0.85, 1], opacity: 1, rotate: [0, 90] }}
          viewport={view}
          transition={{ duration: 1.2, delay: sp.d }}
        />
      ))}
    </Frame>
  );
}

/* 4 · We cook, serve & clean up: steaming steel basin over a banana leaf */
function Serve({ accent }: { accent: string }) {
  const reduce = useReducedMotion();
  return (
    <Frame label="A steaming steel basin of biriyani served over a banana leaf">
      {/* leaf */}
      <motion.path
        d="M14 132c40-22 150-24 196-4-40 22-152 24-196 4z" fill={accent} fillOpacity={0.18} stroke={accent}
        initial={{ pathLength: 0, opacity: 0 }} whileInView={{ pathLength: 1, opacity: 1 }} viewport={view}
        transition={{ duration: 1.2, ease: [0.65, 0, 0.35, 1] }}
      />
      <P d="M14 132c70-6 130-6 196-4" delay={0.5} stroke={accent} />
      <P d="M60 127l-8 10M100 126l-6 11M140 126l-4 11M176 127l-2 9" delay={0.8} dur={0.5} stroke={accent} />

      {/* basin */}
      <P d="M40 78h140" delay={0.4} />
      <P d="M48 78l10 30a12 12 0 0 0 11 8h82a12 12 0 0 0 11-8l10-30" delay={0.55} />
      <P d="M40 78c-8 0-10 8-4 10M180 78c8 0 10 8 4 10" delay={0.9} dur={0.5} />
      {/* rice mound */}
      <motion.path
        d="M60 78c8-14 30-20 50-20s42 6 50 20z" fill={accent} fillOpacity={0.35} stroke="none"
        initial={{ opacity: 0, y: 6 }} whileInView={{ opacity: 1, y: 0 }} viewport={view}
        transition={{ duration: 0.7, delay: 1.1 }}
      />
      {/* spatula */}
      <motion.g
        initial={{ rotate: -20, opacity: 0 }} whileInView={{ rotate: 0, opacity: 1 }} viewport={view}
        style={{ originX: 0, originY: 1 }} transition={{ type: "spring", stiffness: 140, damping: 12, delay: 1.2 }}
      >
        <path d="M150 70l30-40" />
        <path d="M176 26l12-4-2 12-6 2z" />
      </motion.g>

      {/* steam */}
      {[82, 108, 134].map((x, i) => (
        <motion.path
          key={x}
          d={`M${x} 50c-7-8 7-14 0-22`}
          stroke={accent}
          initial={{ opacity: 0, y: 6 }}
          whileInView={reduce ? { opacity: 0.9, y: 0 } : { opacity: [0, 0.9, 0], y: [6, -6, -14] }}
          viewport={{ once: false }}
          transition={{ duration: 2.4, repeat: reduce ? 0 : Infinity, delay: 1.3 + i * 0.5, ease: "easeInOut" }}
        />
      ))}
    </Frame>
  );
}

export function ProcessArt({ step, accent }: { step: number; accent: string }) {
  if (step === 0) return <Chat accent={accent} />;
  if (step === 1) return <MenuPlan accent={accent} />;
  if (step === 2) return <Confirm accent={accent} tick="#fff6e6" />;
  return <Serve accent={accent} />;
}

