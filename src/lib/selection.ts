"use client";

import { useSyncExternalStore } from "react";
import { packages } from "@/data/packages";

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
    const saved = raw ? (JSON.parse(raw) as SelectedDish[]) : EMPTY;
    // Packages always show their current name, even if saved under an older one
    cache = saved.map((d) => ({ ...d, name: packages.find((p) => p.id === d.id)?.name ?? d.name }));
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
    /** One package per meat: choosing Package 2 replaces Package 1. Dishes already added stay. */
    togglePackage: (pkg: SelectedDish) => {
      const family = pkg.id.slice(0, pkg.id.lastIndexOf("-") + 1);
      const others = items.filter((d) => !d.id.startsWith(family));
      write(items.some((d) => d.id === pkg.id) ? others : [pkg, ...others]);
    },
    remove: (id: string) => write(items.filter((d) => d.id !== id)),
    clear: () => write([]),
  };
}
