"use client";

import { usePathname } from "next/navigation";

/**
 * The page's address. When Vercel refreshes the home page it can call it "/index";
 * the browser says "/", and React then has to rebuild the page.
 */
export function usePath() {
  const p = usePathname();
  return p === "/index" ? "/" : p;
}
