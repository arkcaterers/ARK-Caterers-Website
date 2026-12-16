"use client";

import { AnimatePresence, motion } from "motion/react";
import { Check, Plus } from "lucide-react";
import type { Diet } from "@/data/menu";
import { useSelection } from "@/lib/selection";
import { announceAdd } from "@/lib/menuEvents";

type Props = { id: string; name: string; category: string; diet: Diet; tone?: "light" | "dark"; size?: "sm" | "md" | "icon" };

/** Add/remove a dish from "My Menu", with a pop, a ring burst and an icon morph. */
export function AddButton({ id, name, category, diet, tone = "light", size = "md" }: Props) {
  const selection = useSelection();
  const picked = selection.has(id);
  const dark = tone === "dark";

  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.88 }}
      whileHover={{ scale: 1.05 }}
      transition={{ type: "spring", stiffness: 500, damping: 22 }}
      onClick={(e) => {
        selection.toggle({ id, name, category, diet });
        announceAdd(e.currentTarget, name, !picked);
      }}
      aria-pressed={picked}
      aria-label={picked ? `Remove ${name} from my menu` : `Add ${name} to my menu`}
      className={`relative inline-flex shrink-0 items-center gap-1.5 overflow-visible rounded-full font-semibold transition-colors duration-300 ${
        size === "sm" ? "h-8 px-3 text-[0.7rem]" : size === "icon" ? "h-10 w-10 justify-center text-xs md:w-auto md:px-4" : "h-9 px-3.5 text-[0.72rem] sm:h-10 sm:px-4 sm:text-xs"
      } ${
        picked
          ? "bg-maroon text-ivory ring-1 ring-maroon"
          : dark
            ? "text-ivory ring-1 ring-gold/70 hover:bg-gold hover:text-maroon-950"
            : "bg-ivory text-maroon ring-1 ring-maroon/35 hover:bg-maroon hover:text-ivory"
      }`}
    >
      <AnimatePresence>
        {picked ? (
          <motion.span
            key="burst"
            className="pointer-events-none absolute inset-0 rounded-full ring-2 ring-gold"
            initial={{ scale: 1, opacity: 0.9 }}
            animate={{ scale: 1.7, opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          />
        ) : null}
      </AnimatePresence>
      <span className="relative flex h-3.5 w-3.5 items-center justify-center">
        <AnimatePresence mode="popLayout" initial={false}>
          {picked ? (
            <motion.span key="c" initial={{ scale: 0, rotate: -90 }} animate={{ scale: 1, rotate: 0 }} exit={{ scale: 0, rotate: 90 }} transition={{ type: "spring", stiffness: 500, damping: 20 }}>
              <Check className="h-3.5 w-3.5" aria-hidden />
            </motion.span>
          ) : (
            <motion.span key="p" initial={{ scale: 0, rotate: 90 }} animate={{ scale: 1, rotate: 0 }} exit={{ scale: 0, rotate: -90 }} transition={{ type: "spring", stiffness: 500, damping: 20 }}>
              <Plus className="h-3.5 w-3.5" aria-hidden />
            </motion.span>
          )}
        </AnimatePresence>
      </span>
      <span className={`relative ${size === "icon" ? "sr-only md:not-sr-only" : ""}`}>{picked ? "Added" : "Add"}</span>
    </motion.button>
  );
}
