"use client";

import { smoothScrollTo } from "@/components/motion/SmoothScroll";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ChevronRight, Search } from "lucide-react";
import { menuPhoto } from "@/data/images";
import { useMenu } from "./MenuData";
import { useSite } from "@/components/SiteProvider";
import { parts, sized } from "@/lib/content";
import { SplitWords } from "@/components/motion/SplitWords";
import { ease } from "@/components/motion/tokens";
import { useMenuView } from "@/lib/menuView";

/** Jump to the explorer and put the cursor in its search box. */
function focusSearch() {
  // there is one search box per layout (left column / top bar): use the visible one
  const box = [...document.querySelectorAll<HTMLInputElement>("[data-menu-search]")].find((b) => b.getClientRects().length);
  const el = document.getElementById("explore");
  if (el) smoothScrollTo(el);
  window.setTimeout(() => box?.focus({ preventScroll: true }), 650);
}

/**
 * Mobile-first menu hero: crest and title. In the Customize view it also has a
 * search "field" that jumps into the explorer and four collection circles.
 */
export function MenuHero() {
  const { menuPage } = useSite();
  const { categories: menu, groups: menuGroups, dishCount } = useMenu();
  const customizing = useMenuView() === "customize";
  return (
    <section className="relative isolate overflow-hidden bg-maroon pb-10 pt-24 text-ivory md:pb-16 md:pt-36">
      <div className="hero-glow-slow absolute left-1/2 top-0 -z-10 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-burgundy/40 royal:bg-burgundy/70 blur-3xl md:h-[620px] md:w-[620px]" aria-hidden />

      <div className="mx-auto max-w-3xl px-5 text-center">
        <motion.nav
          aria-label="Breadcrumb"
          className="flex items-center justify-center gap-1.5 text-xs text-ivory/60"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          <Link href="/" className="hover:text-gold">Home</Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden />
          <span aria-current="page" className="text-gold">Menu</span>
        </motion.nav>

        <motion.div
          className="mx-auto mt-5 w-14 md:w-16"
          initial={{ opacity: 0, scale: 0.6, rotate: -20 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 160, damping: 16, delay: 0.15 }}
        >
          <Image src="/brand/crest-gold.svg" alt="" width={64} height={60} priority />
        </motion.div>

        <h1 className="mt-4 text-[2.9rem] leading-[0.95] md:text-7xl">
          {parts(menuPage.title).map((p, i) => (
            <SplitWords key={i} text={p.text} delay={0.25 + i * 0.1} className={`mr-3 last:mr-0 ${p.accent ? "italic text-gold" : ""}`} />
          ))}
        </h1>

        <motion.p
          className="mx-auto mt-4 max-w-md text-[0.95rem] leading-relaxed text-ivory/75 md:text-lg"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease, delay: 0.5 }}
        >
          {customizing ? (
            <>
              {dishCount} dishes across {menu.length} categories. Tap <strong className="text-gold">+</strong> on anything you
              love to build your own menu.
            </>
          ) : (
            menuPage.intro
          )}
        </motion.p>

        {customizing ? <motion.button
          type="button"
          onClick={focusSearch}
          className="group mx-auto mt-7 flex w-full max-w-md items-center gap-3 rounded-2xl bg-ivory px-4 py-3.5 text-left text-ember shadow-[0_20px_40px_-20px_rgba(0,0,0,.6)] ring-1 ring-gold/40 transition hover:ring-gold"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease, delay: 0.65 }}
          whileTap={{ scale: 0.98 }}
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-maroon text-gold">
            <Search className="h-4 w-4" aria-hidden />
          </span>
          <span className="flex-1">
            <span className="block text-sm font-semibold text-maroon">Search the menu</span>
            <span className="block text-xs text-ember-soft">Biryani, chicken 65, payasam…</span>
          </span>
          <ChevronRight className="h-4 w-4 text-gold-deep transition group-hover:translate-x-0.5" aria-hidden />
        </motion.button> : null}
      </div>

      {/* Story-style collection circles */}
      {customizing ? <nav aria-label="Menu collections" className="mx-auto mt-9 max-w-3xl px-3 md:mt-12">
        <ul className="grid grid-cols-4 gap-1">
          {menuGroups.map((g, i) => {
            const count = menu.filter((c) => c.group === g.id).reduce((n, c) => n + c.dishes.length, 0);
            return (
              <motion.li
                key={g.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease, delay: 0.8 + i * 0.07 }}
              >
                <a href={`#group-${g.id}`} className="group flex flex-col items-center text-center">
                  <span className="relative block rounded-full bg-[conic-gradient(from_180deg,var(--color-gold),var(--color-gold-light),#80601F,var(--color-gold))] p-[2.5px]">
                    <span className="block rounded-full bg-maroon p-[3px]">
                      <span className="relative block h-[4.1rem] w-[4.1rem] overflow-hidden rounded-full md:h-24 md:w-24">
                        <Image
                          src={sized(menuPhoto(g.image).src, 300)}
                          alt=""
                          fill
                          sizes="96px"
                          className="object-cover transition duration-700 group-hover:scale-110"
                        />
                      </span>
                    </span>
                  </span>
                  <span className="mt-2 text-[0.72rem] font-semibold leading-tight text-ivory md:text-sm">{g.title.split(" & ")[0]}</span>
                  <span className="mt-0.5 text-[0.62rem] text-gold/80 md:text-xs">{count} dishes</span>
                </a>
              </motion.li>
            );
          })}
        </ul>
      </nav> : null}
    </section>
  );
}
