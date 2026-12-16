"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { Menu, Phone, X } from "lucide-react";
import { nav, site } from "@/lib/site";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const { scrollY } = useScroll();
  // The menu remembers which page it was opened on, so navigating closes it.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;

  // Solid after a little scroll; slides away while scrolling down, returns on scroll up.
  // Direction only counts once you have travelled ~60px one way, so tiny
  // smooth-scroll/trackpad steps never toggle it back and forth (no flicker).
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
    // reset the counter when direction changes
    if (delta !== 0 && Math.sign(delta) !== Math.sign(travel.current)) travel.current = 0;
    travel.current += delta;
    if (travel.current > 60) setHidden(true);
    else if (travel.current < -60) setHidden(false);
  });

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const solid = scrolled || open;

  // Let sticky bars (e.g. the menu toolbar) sit right under the header when it is visible
  useEffect(() => {
    document.documentElement.dataset.header = hidden && !open ? "hidden" : "shown";
  }, [hidden, open]);

  return (
    <>
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,transform] duration-500 ease-[cubic-bezier(.22,1,.36,1)] ${
        hidden && !open ? "-translate-y-full" : "translate-y-0"
      } ${
        solid ? "bg-maroon/95 shadow-[0_10px_40px_-20px_rgba(0,0,0,.6)] backdrop-blur-md" : "bg-gradient-to-b from-maroon-950/70 to-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:h-24 lg:px-8">
        <Link href="/" className="flex items-center gap-3" aria-label={`${site.name} home`}>
          <Image
            src="/brand/submark-gold.png"
            alt=""
            width={64}
            height={60}
            priority
            className={`h-auto transition-all duration-500 ${solid ? "w-12 lg:w-14" : "w-14 lg:w-16"}`}
          />
          <span className="leading-none">
            <span className="block font-display text-2xl font-semibold tracking-wide text-ivory lg:text-[1.7rem]">
              ARK Caterers
            </span>
            <span className="eyebrow mt-1 block text-[0.6rem] tracking-[0.32em] text-gold">A Royal Kitchen</span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 xl:flex">
          {nav.slice(1).map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`group/nav relative px-3 py-2 text-[0.92rem] font-medium transition-colors ${
                  active ? "text-gold" : "text-ivory/85 hover:text-gold"
                }`}
              >
                {item.label}
                {active ? (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute inset-x-3 -bottom-0.5 h-px bg-gold"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                ) : (
                  <span className="absolute inset-x-3 -bottom-0.5 h-px origin-left scale-x-0 bg-gold/60 transition-transform duration-300 group-hover/nav:scale-x-100" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={site.phoneHref}
            className="hidden items-center gap-2 text-sm font-semibold text-ivory/90 hover:text-gold lg:flex"
          >
            <Phone className="h-4 w-4 text-gold" aria-hidden />
            {site.phone}
          </a>
          <Link
            href="/contact"
            className="hidden rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-maroon-950 transition hover:bg-gold-light sm:inline-flex"
          >
            Get a Quote
          </Link>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-gold/50 text-ivory xl:hidden"
            onClick={() => setOpenOn(open ? null : pathname)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
    </header>

      {/* Mobile navigation (outside the header: its backdrop blur would trap a fixed child) */}
      <div
        id="mobile-nav"
        className={`pattern-arch fixed inset-x-0 bottom-0 top-20 z-40 overflow-y-auto bg-maroon transition-all duration-500 xl:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
        style={{ backgroundBlendMode: "soft-light" }}
      >
        <nav aria-label="Mobile" className="flex flex-col px-6 pb-32 pt-6">
          {nav.map((item, i) => (
            <Link
              key={item.href}
              href={item.href}
              className={`border-b border-gold/15 py-4 font-display text-3xl transition-all duration-500 ${
                pathname === item.href ? "text-gold" : "text-ivory"
              } ${open ? "translate-x-0 opacity-100" : "-translate-x-4 opacity-0"}`}
              style={{ transitionDelay: open ? `${80 + i * 40}ms` : "0ms" }}
            >
              {item.label}
            </Link>
          ))}
          <div className="mt-8 flex flex-col gap-3">
            <Link href="/contact" className="rounded-full bg-gold py-4 text-center font-semibold text-maroon-950">
              Get a Free Quote
            </Link>
            <a href={site.phoneHref} className="rounded-full border border-gold/60 py-4 text-center font-semibold text-ivory">
              Call {site.phone}
            </a>
          </div>
        </nav>
      </div>
    </>
  );
}
