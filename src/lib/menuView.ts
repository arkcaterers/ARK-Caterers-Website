"use client";

import { useSyncExternalStore } from "react";

/**
 * The Menu page opens on the packages. The full dish list lives behind
 * "Customize menu" and is kept in the URL hash, so Back returns to the
 * packages and links to a category (#cat-…) still open the right view.
 */
export type MenuView = "packages" | "customize";

const EVENT = "ark:menu-view";
const read = (): MenuView => (/^#(customize|explore|cat-|group-)/.test(window.location.hash) ? "customize" : "packages");

function subscribe(cb: () => void) {
  const events = ["hashchange", "popstate", EVENT];
  events.forEach((e) => window.addEventListener(e, cb));
  return () => events.forEach((e) => window.removeEventListener(e, cb));
}

export function useMenuView() {
  return useSyncExternalStore<MenuView>(subscribe, read, () => "packages");
}

export function setMenuView(view: MenuView) {
  window.history.pushState(null, "", view === "customize" ? "#customize" : window.location.pathname);
  window.dispatchEvent(new Event(EVENT));
}
