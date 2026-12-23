"use client";

import { useSyncExternalStore } from "react";
import type { MenuPackage } from "@/data/packages";

/**
 * "My menu" shortlist. Visitors add dishes on the Menu page and the list is
 * attached to their enquiry. Stored in localStorage so it survives reloads.
 */
export type SelectedDish = { id: string; name: string; category: string; diet: "veg" | "nonveg" | "egg" };

const KEY = "ark-menu-selection";
const listeners = new Set<() => void>();
const EMPTY: SelectedDish[] = [];
let cache: SelectedDish[] | null = null;

function read(): SelectedDish[] {
  if (typeof window === "undefined") return EMPTY;
  if (cache) return cache;
  try {
    const raw = window.localStorage.getItem(KEY);
    cache = raw ? (JSON.parse(raw) as SelectedDish[]) : EMPTY;
  } catch {
    cache = EMPTY;
  }
  return cache;
}

function write(next: SelectedDish[]) {
  cache = next;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* storage may be unavailable (private mode) — keep in memory */
  }
  listeners.forEach((l) => l());
}

/** Packages always show their current name, even if saved under an older one. */
export function syncSelection(packages: MenuPackage[]) {
  const items = read();
  const next = items.map((d) => {
    const name = packages.find((p) => p.id === d.id)?.name;
    return name && name !== d.name ? { ...d, name } : d;
  });
  if (next.some((d, i) => d !== items[i])) write(next);
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      cache = null;
      cb();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}

export function useSelection() {
  const items = useSyncExternalStore(subscribe, read, () => EMPTY);
  return {
    items,
    has: (id: string) => items.some((d) => d.id === id),
    toggle: (dish: SelectedDish) =>
      write(items.some((d) => d.id === dish.id) ? items.filter((d) => d.id !== dish.id) : [...items, dish]),
    /** One package per meat: choosing Package 2 replaces Package 1. `family` is every package of that meat. Dishes stay. */
    togglePackage: (pkg: SelectedDish, family: string[]) => {
      const others = items.filter((d) => !family.includes(d.id));
      write(items.some((d) => d.id === pkg.id) ? others : [pkg, ...others]);
    },
    remove: (id: string) => write(items.filter((d) => d.id !== id)),
    clear: () => write([]),
  };
}
