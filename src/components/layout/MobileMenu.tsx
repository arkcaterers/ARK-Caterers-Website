"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { useSite } from "@/components/SiteProvider";
import { navMenu, useNavMenu } from "@/lib/navStore";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { ease } from "@/components/motion/tokens";

const hints: Record<string, string> = {
  "/": "Start here",
  "/about": "Our story",
  "/services": "Every occasion",
  "/menu": "Build your feast",
  "/gallery": "Moments",
  "/reviews": "Kind words",
  "/faq": "Good to know",
  "/contact": "Get a quote",
};

/** Origin of the curtain: the menu button in the top-right corner. */
const ORIGIN = "calc(100% - 2.6rem) 2.6rem";

/**
 * Full-screen curtain menu for phones and tablets. A maroon circle grows out
 * of the menu button; links rise out of masks one after another.
 */
export function MobileMenu() {
  const { business: site, nav: allNav } = useSite();
  const nav = allNav.filter((n) => n.show);
  const open = useNavMenu();
  const pathname = usePathname();
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") navMenu.set(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          id="mobile-menu"
          data-lenis-prevent
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className="fixed inset-0 z-[45] overflow-y-auto overscroll-contain bg-maroon text-ivory xl:hidden"
          initial={reduce ? { opacity: 0 } : { clipPath: `circle(0% at ${ORIGIN})` }}
          animate={reduce ? { opacity: 1 } : { clipPath: `circle(150% at ${ORIGIN})` }}
          exit={reduce ? { opacity: 0 } : { clipPath: `circle(0% at ${ORIGIN})` }}
          transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
        >
          {/* decoration */}
          <motion.span
            aria-hidden
            className="pointer-events-none absolute -bottom-[0.18em] left-0 select-none whitespace-nowrap font-display text-[42vw] font-semibold italic leading-none text-ivory/[0.04]"
            initial={{ x: "10%" }}
            animate={{ x: "-6%" }}
            transition={{ duration: 8, ease: "linear" }}
          >
            ARK
          </motion.span>

          <div className="relative mx-auto flex min-h-full max-w-2xl flex-col px-6 pb-32 pt-28 sm:px-10">
            <motion.p
              className="eyebrow flex items-center gap-3 text-[0.62rem] text-gold"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.6, ease }}
            >
              <span className="h-px w-8 bg-gold" aria-hidden /> Menu
            </motion.p>

            <nav aria-label="Mobile" className="mt-5">
              <ul>
                {nav.map((item, i) => {
                  const active = pathname === item.id;
                  return (
                    <li key={item.id} className="border-b border-ivory/10">
                      <Link
                        href={item.id}
                        onClick={() => navMenu.set(false)}
                        aria-current={active ? "page" : undefined}
                        className="group flex items-center gap-4 py-3 active:opacity-70"
                      >
                        <span className="w-7 self-start pt-3 text-[0.7rem] font-bold tabular-nums text-gold/70">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="block flex-1 overflow-hidden">
                          <motion.span
                            className="block"
                            initial={{ y: "110%" }}
                            animate={{ y: "0%" }}
                            exit={{ y: "110%", transition: { duration: 0.3 } }}
                            transition={{ duration: 0.8, ease, delay: 0.25 + i * 0.05 }}
                          >
                            <span
                              className={`block font-display text-[2.35rem] leading-[1.05] tracking-tight sm:text-5xl ${
                                active ? "italic text-gold" : "text-ivory"
                              }`}
                            >
                              {item.label}
                            </span>
                            <span className="mt-0.5 block text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-ivory/45">
                              {hints[item.id]}
                            </span>
                          </motion.span>
                        </span>
                        <motion.span
                          initial={{ opacity: 0, scale: 0.4 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 0.45 + i * 0.05, type: "spring", stiffness: 400, damping: 22 }}
                          className={`flex h-10 w-10 items-center justify-center rounded-full border transition-colors duration-300 ${
                            active ? "border-gold bg-gold text-maroon-950" : "border-ivory/20 text-ivory/70 group-hover:border-gold group-hover:text-gold"
                          }`}
                        >
                          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" aria-hidden />
                        </motion.span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <motion.div
              className="mt-10 grid grid-cols-2 gap-3"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.7, ease }}
            >
              <a href={site.phoneHref} className="flex flex-col gap-3 rounded-3xl bg-gold p-5 text-maroon-950 active:scale-[.98]">
                <Phone className="h-5 w-5" aria-hidden />
                <span>
                  <span className="block text-[0.65rem] font-extrabold uppercase tracking-[0.2em] opacity-70">Call us</span>
                  <span className="mt-1 block font-display text-lg font-semibold leading-tight">{site.phone.replace("+91 ", "")}</span>
                </span>
              </a>
              <a
                href={site.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col gap-3 rounded-3xl bg-ivory/[0.07] p-5 ring-1 ring-ivory/15 active:scale-[.98]"
              >
                <WhatsAppIcon className="h-5 w-5 text-[#5ee08f]" />
                <span>
                  <span className="block text-[0.65rem] font-extrabold uppercase tracking-[0.2em] text-ivory/60">Chat</span>
                  <span className="mt-1 block font-display text-lg leading-tight">WhatsApp</span>
                </span>
              </a>
              <a
                href={`mailto:${site.email}`}
                className="col-span-2 flex items-center gap-3 rounded-full px-1 text-sm text-ivory/70"
              >
                <Mail className="h-4 w-4 text-gold" aria-hidden />
                {site.email}
              </a>
            </motion.div>

            <motion.div
              className="mt-auto flex items-center gap-3 pt-10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9, duration: 0.6 }}
            >
              <Image src="/brand/crest-gold.svg" alt="" width={44} height={41} className="h-auto w-11" />
              <p className="text-xs leading-relaxed text-ivory/55">
                {site.tagline}
                <br />
                {site.address}
              </p>
            </motion.div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
