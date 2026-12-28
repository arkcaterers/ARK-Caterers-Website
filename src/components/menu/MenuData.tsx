"use client";

import { createContext, useContext, useEffect, useMemo, type ReactNode } from "react";
import type { SiteMenu } from "@/lib/liveMenu";
import { syncSelection } from "@/lib/selection";

type Value = SiteMenu & { dishCount: number };

const Ctx = createContext<Value | null>(null);

/** Gives the menu components the menu that the ARK Website Editor app published. */
export function MenuData({ menu, children }: { menu: SiteMenu; children: ReactNode }) {
  const value = useMemo(() => ({ ...menu, dishCount: menu.categories.reduce((n, c) => n + c.dishes.length, 0) }), [menu]);
  useEffect(() => syncSelection(menu.packages), [menu]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useMenu() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useMenu needs <MenuData> around it");
  return v;
}
