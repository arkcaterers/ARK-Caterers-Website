/**
 * ARK motion identity — "Premium" personality.
 * One signature curve, three durations, one entrance pattern (rise + fade).
 */
export const ease = [0.22, 1, 0.36, 1] as const; // signature: soft decelerate, no overshoot
export const easeInOut = [0.65, 0, 0.35, 1] as const;
export const easeIn = [0.4, 0, 1, 1] as const; // exits

export const dur = { fast: 0.25, base: 0.55, slow: 0.9 } as const;

export const spring = { type: "spring", stiffness: 260, damping: 30, mass: 0.9 } as const;
export const springSoft = { type: "spring", stiffness: 120, damping: 20 } as const;
export const springPop = { type: "spring", stiffness: 520, damping: 22 } as const;

export const rise = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: dur.slow, ease } },
};
