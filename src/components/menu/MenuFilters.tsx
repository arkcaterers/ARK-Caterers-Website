"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, type MouseEvent } from "react";
import { createPortal } from "react-dom";
import { Search, X } from "lucide-react";
import type { MenuCategory } from "@/data/menu";
import { useMenu } from "./MenuData";
import { DietMark } from "@/components/ui/Icons";

export type DietFilter = "all" | "veg" | "nonveg";

const dietOptions: { v: DietFilter; label: string }[] = [
  { v: "all", label: "All" },
  { v: "veg", label: "Veg" },
  { v: "nonveg", label: "Non-veg" },
];

export function MenuSearch({ query, onQuery }: { query: string; onQuery: (q: string) => void }) {
  const { dishCount } = useMenu();
  return (
    <label className="relative block min-w-0 flex-1">
      <span className="sr-only">Search dishes</span>
      <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gold-deep" aria-hidden />
      <input
        data-menu-search
        type="search"
        value={query}
        onChange={(e) => onQuery(e.target.value)}
        placeholder={`Search ${dishCount} dishes…`}
        className="h-11 w-full rounded-xl bg-cream pl-10 pr-9 text-base text-ember outline-none ring-1 ring-gold/40 transition placeholder:text-ember-soft/70 focus:ring-2 focus:ring-maroon md:text-sm [&::-webkit-search-cancel-button]:hidden"
      />
      <AnimatePresence>
        {query ? (
          <motion.button
            type="button"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            onClick={() => onQuery("")}
            aria-label="Clear search"
            className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-ember-soft hover:bg-maroon/10"
          >
            <X className="h-4 w-4" />
          </motion.button>
        ) : null}
      </AnimatePresence>
    </label>
  );
}

/** `id` keeps the sliding highlight separate when two copies are on the page. */
export function DietSwitch({ id, diet, onDiet }: { id: string; diet: DietFilter; onDiet: (d: DietFilter) => void }) {
  return (
    <div role="radiogroup" aria-label="Filter by diet" className="flex h-11 items-center rounded-xl bg-cream p-1 ring-1 ring-gold/40">
      {dietOptions.map(({ v, label }) => (
        <button
          key={v}
          type="button"
          role="radio"
          aria-checked={diet === v}
          onClick={() => onDiet(v)}
          className={`relative flex h-full flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg px-2 text-[0.82rem] font-semibold transition-colors ${
            diet === v ? "theme-keep text-ivory" : "text-maroon hover:text-burgundy"
          }`}
        >
          {diet === v ? (
            <motion.span layoutId={`diet-pill-${id}`} className="absolute inset-0 rounded-lg bg-maroon" transition={{ type: "spring", stiffness: 420, damping: 34 }} />
          ) : null}
          {v !== "all" ? <DietMark diet={v} className="relative bg-ivory" /> : null}
          <span className="relative">{label}</span>
        </button>
      ))}
    </div>
  );
}

/** Every category, top to bottom, under its collection heading. */
export function CategoryList({
  cats,
  active,
  onPick,
  roomy = false,
}: {
  cats: MenuCategory[];
  active: string;
  onPick?: (e: MouseEvent<HTMLAnchorElement>, id: string) => void;
  roomy?: boolean;
}) {
  const { groups: menuGroups } = useMenu();
  return (
    <nav aria-label="Menu categories" className="space-y-4">
      {menuGroups.map((g) => {
        const list = cats.filter((c) => c.group === g.id);
        if (!list.length) return null;
        return (
          <div key={g.id}>
            <p className="px-3 pb-1 font-display text-[1.02rem] font-semibold leading-tight text-maroon">{g.title}</p>
            <ul>
              {list.map((c) => {
                const on = active === c.id;
                return (
                  <li key={c.id}>
                    <a
                      href={`#cat-${c.id}`}
                      data-cat-link={c.id}
                      aria-current={on ? "true" : undefined}
                      onClick={onPick ? (e) => onPick(e, c.id) : undefined}
                      className={`flex items-center justify-between gap-3 rounded-lg px-3 font-medium leading-snug transition-colors duration-200 ${
                        roomy ? "min-h-11 py-2 text-[0.95rem]" : "py-1.5 text-[0.86rem]"
                      } ${on ? "theme-keep bg-maroon text-ivory" : "text-ember hover:bg-maroon/10"}`}
                    >
                      {c.title}
                      <span className={`text-xs tabular-nums ${on ? "text-gold" : "text-ember-soft"}`}>{c.dishes.length}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        );
      })}
    </nav>
  );
}

/** Phones and tablets: the same vertical list, sliding in from the left edge. */
export function FilterDrawer({
  open,
  onClose,
  cats,
  active,
  diet,
  onDiet,
  onJump,
}: {
  open: boolean;
  onClose: () => void;
  cats: MenuCategory[];
  active: string;
  diet: DietFilter;
  onDiet: (d: DietFilter) => void;
  onJump: (id: string) => void;
}) {
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const before = document.activeElement as HTMLElement | null;
    const wide = window.matchMedia("(min-width: 1024px)");
    const onWide = () => wide.matches && onClose();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key !== "Tab" || !panel.current) return;
      const stops = panel.current.querySelectorAll<HTMLElement>("a, button");
      const first = stops[0];
      const last = stops[stops.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    panel.current?.querySelector<HTMLElement>("button")?.focus({ preventScroll: true });
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
      before?.focus({ preventScroll: true });
    };
  }, [open, onClose]);

  if (typeof document === "undefined") return null;
  return createPortal(
    <AnimatePresence>
      {open ? (
        <div className="fixed inset-0 z-[70] lg:hidden" role="dialog" aria-modal="true" aria-label="Filter the menu">
          <motion.div
            onClick={onClose}
            className="absolute inset-0 bg-maroon-950/60"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
          <motion.div
            ref={panel}
            className="absolute inset-y-0 left-0 flex w-[84vw] max-w-[340px] flex-col bg-ivory shadow-2xl"
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 34 }}
          >
            <div className="flex items-center justify-between px-5 pb-3 pt-5">
              <h2 className="text-[1.7rem] leading-none text-maroon">Filter menu</h2>
              <button type="button" onClick={onClose} aria-label="Close filters" className="flex h-11 w-11 items-center justify-center rounded-full text-maroon ring-1 ring-maroon/30">
                <X className="h-5 w-5" aria-hidden />
              </button>
            </div>
            <div className="px-5 pb-4">
              <DietSwitch id="drawer" diet={diet} onDiet={onDiet} />
            </div>
            <div data-lenis-prevent className="flex-1 overflow-y-auto overscroll-contain border-t border-gold/30 px-3 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-4">
              <CategoryList
                roomy
                cats={cats}
                active={active}
                onPick={(e, id) => {
                  e.preventDefault();
                  onJump(id);
                }}
              />
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>,
    document.body,
  );
}
