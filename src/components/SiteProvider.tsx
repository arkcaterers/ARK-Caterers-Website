"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { SiteContent } from "@/lib/content";

const Ctx = createContext<SiteContent | null>(null);

/** Gives every component the words and photos published from the ARK Website Editor app. */
export function SiteProvider({ site, children }: { site: SiteContent; children: ReactNode }) {
  return <Ctx.Provider value={site}>{children}</Ctx.Provider>;
}

export function useSite() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useSite needs <SiteProvider> around it");
  return v;
}
