"use client";

import Image from "next/image";
import Link from "next/link";
import { usePath } from "@/lib/usePath";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { ArrowUpRight, Phone } from "lucide-react";
import { useSite } from "@/components/SiteProvider";
import { navMenu, useNavMenu } from "@/lib/navStore";
import { MobileMenu } from "./MobileMenu";
import { ThemeToggle } from "./ThemeToggle";

export function Header() {
  const { business: site, nav, announcement: notice } = useSite();
  const pathname = usePath();
  const open = useNavMenu();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const { scrollY } = useScroll();

  // Navigating anywhere closes the curtain menu.
  useEffect(() => {
    navMenu.set(false);
  }, [pathname]);

  // Slides away while scrolling down, returns on scroll up. Direction only
  // counts after ~60px of travel, so small trackpad steps never flicker it.
  const lastY = useRef(0);
  const travel = useRef(0);
  useMotionValueEvent(scrollY, "change", (y) => {
    const delta = y - lastY.current;
    lastY.current = y;
    setScrolled(y > 24);
    if (y < 160) {
      travel.current = 0;
      setHidden(false);
      return;
    }
    if (delta !== 0 && Math.sign(delta) !== Math.sign(travel.current)) travel.current = 0;
    travel.current += delta;
    if (travel.current > 60) setHidden(true);
    else if (travel.current < -60) setHidden(false);
  });

  useEffect(() => {
    document.documentElement.dataset.header = hidden && !open ? "hidden" : "shown";
  }, [hidden, open]);

  const glass = `bg-ivory/80 backdrop-blur-xl ring-1 ring-maroon/10 transition-shadow duration-500 ${
    scrolled ? "shadow-[0_18px_40px_-22px_rgba(12,11,10,.45)]" : "shadow-[0_8px_30px_-24px_rgba(12,11,10,.35)]"
  }`;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] ${
          hidden && !open ? "-translate-y-[120%]" : "translate-y-0"
        }`}
      >
        {notice.show && notice.text ? (
          <p className="flex min-h-9 items-center justify-center gap-3 bg-maroon-950 px-4 py-1.5 text-center text-xs font-semibold leading-snug text-ivory sm:text-sm">
            {notice.text}
            {notice.button && notice.link ? (
              <a href={notice.link} className="shrink-0 font-bold text-gold underline underline-offset-4">
                {notice.button}
              </a>
            ) : null}
          </p>
        ) : null}
        <div className="relative mx-auto flex max-w-[1500px] items-center justify-between gap-2 px-3 pt-3 sm:gap-3 sm:px-5 lg:px-8 lg:pt-4">
          {/* Logo capsule */}
          <Link
            href="/"
            aria-label={`${site.name} home`}
            className={`group flex items-center gap-2.5 rounded-full py-1.5 pl-1.5 pr-4 ${glass}`}
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-maroon transition-transform duration-500 group-hover:rotate-[-8deg] lg:h-12 lg:w-12">
              <Image src="/brand/crest-gold.svg" alt="" width={40} height={37} priority className="h-auto w-8 lg:w-9" />
            </span>
            <span className="leading-none">
              <span className="block font-display text-[1.2rem] font-semibold tracking-tight text-maroon lg:text-[1.35rem]">
                {site.name}
              </span>
              <span className="eyebrow mt-1 block text-[0.52rem] tracking-[0.34em] text-gold-deep">{site.seal}</span>
            </span>
          </Link>

          {/* Desktop nav capsule with a hover pill that glides between links */}
          <nav
            aria-label="Main"
            className={`hidden items-center rounded-full p-1.5 xl:flex ${glass}`}
            onMouseLeave={() => setHovered(null)}
          >
            {nav.filter((n) => n.show && n.id !== "/").map((item) => {
              const active = pathname === item.id;
              const show = hovered ? hovered === item.id : active;
              return (
                <Link
                  key={item.id}
                  href={item.id}
                  aria-current={active ? "page" : undefined}
                  onMouseEnter={() => setHovered(item.id)}
                  onFocus={() => setHovered(item.id)}
                  className={`relative rounded-full px-4 py-2.5 text-[0.9rem] font-semibold transition-colors duration-300 ${
                    show ? "theme-keep text-ivory" : "text-maroon/80 hover:text-maroon"
                  }`}
                >
                  {show ? (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 -z-0 rounded-full bg-maroon"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  ) : null}
                  <span className="relative">{item.label}</span>
                  {active ? (
                    <span className="absolute -bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-gold" aria-hidden />
                  ) : null}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <a
              href={site.phoneHref}
              className={`hidden items-center gap-2 rounded-full px-4 py-3 text-sm font-bold text-maroon lg:flex ${glass}`}
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inset-0 animate-ping rounded-full bg-gold" aria-hidden />
                <span className="relative h-2 w-2 rounded-full bg-gold" aria-hidden />
              </span>
              <Phone className="h-4 w-4 text-gold-deep" aria-hidden />
              {site.phone}
            </a>
            <Link
              href="/contact"
              className="group hidden items-center gap-2 rounded-full bg-maroon py-1.5 pl-5 pr-1.5 text-sm font-bold text-ivory shadow-[0_14px_30px_-14px_rgba(12,11,10,.9)] transition hover:bg-burgundy dark:bg-gold dark:text-maroon-950 dark:hover:bg-gold-light sm:inline-flex"
            >
              Get a quote
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gold text-maroon-950 dark:bg-maroon-950 dark:text-gold transition-transform duration-500 group-hover:rotate-45">
                <ArrowUpRight className="h-4 w-4" aria-hidden />
              </span>
            </Link>

            {/* Mobile menu button: two bars that morph into a cross */}
            <button
              type="button"
              onClick={() => navMenu.toggle()}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className={`group flex h-[3.4rem] items-center gap-3 rounded-full pl-5 pr-2 text-sm font-bold text-maroon xl:hidden ${glass}`}
            >
              <span className="relative hidden h-5 overflow-hidden sm:block">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={open ? "close" : "menu"}
                    className="block"
                    initial={{ y: "100%" }}
                    animate={{ y: "0%" }}
                    exit={{ y: "-100%" }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {open ? "Close" : "Menu"}
                  </motion.span>
                </AnimatePresence>
              </span>
              <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-maroon">
                <span
                  className={`absolute h-[2px] w-4 rounded bg-ivory transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] ${
                    open ? "rotate-45" : "-translate-y-[4px]"
                  }`}
                />
                <span
                  className={`absolute h-[2px] rounded bg-gold transition-all duration-500 ease-[cubic-bezier(.22,1,.36,1)] ${
                    open ? "w-4 -rotate-45" : "w-2.5 translate-x-[3px] translate-y-[4px]"
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      <MobileMenu />
    </>
  );
}
