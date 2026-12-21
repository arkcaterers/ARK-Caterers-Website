"use client";

import { useSyncExternalStore } from "react";

/** Tiny shared store for the mobile menu, so the header button and the bottom dock control the same curtain. */
let open = false;
const listeners = new Set<() => void>();

export const navMenu = {
  get: () => open,
  set(value: boolean) {
    if (open === value) return;
    open = value;
    listeners.forEach((l) => l());
  },
  toggle() {
    navMenu.set(!open);
  },
  subscribe(listener: () => void) {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  },
};

export function useNavMenu() {
  return useSyncExternalStore(navMenu.subscribe, navMenu.get, () => false);
}
