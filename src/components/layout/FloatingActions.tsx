"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useState } from "react";
import { House, LayoutGrid, Phone, UtensilsCrossed, X } from "lucide-react";
import { useSite } from "@/components/SiteProvider";
import { navMenu, useNavMenu } from "@/lib/navStore";
import { WhatsAppIcon } from "@/components/ui/Icons";

/** Floating WhatsApp button (desktop) and an app-style floating dock (phones & tablets). */
export function FloatingActions() {
  const { business: site } = useSite();
  const wa = site.whatsappHref;
  const pathname = usePathname();
  const open = useNavMenu();
  const { scrollY } = useScroll();
  const [showWa, setShowWa] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setShowWa(y > 380));

  const active = open ? "more" : pathname === "/" ? "home" : pathname === "/menu" ? "menu" : null;

  const item = "relative flex h-full flex-1 flex-col items-center justify-center gap-0.5 text-[0.62rem] font-bold tracking-wide";
  const pill = (key: string) =>
    active === key ? (
      <motion.span
        layoutId="dock-pill"
        className="absolute inset-x-1 inset-y-1.5 -z-0 rounded-full bg-ivory/[0.12] ring-1 ring-gold/30"
        transition={{ type: "spring", stiffness: 420, damping: 32 }}
      />
    ) : null;

  return (
    <>
      <AnimatePresence>
        {showWa ? (
          <motion.a
            href={wa}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with us on WhatsApp"
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 320, damping: 26 }}
            className="group fixed bottom-6 right-6 z-40 hidden items-center gap-3 rounded-full bg-maroon py-2 pl-2 pr-5 text-ivory shadow-[0_18px_40px_-14px_rgba(43,10,17,.7)] ring-1 ring-gold/30 transition-colors hover:bg-burgundy lg:flex"
          >
            <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-[#1f9d55]">
              <span className="absolute inset-0 animate-ping rounded-full bg-[#1f9d55]/50" aria-hidden />
              <WhatsAppIcon className="relative h-5 w-5 text-white" />
            </span>
            <span className="text-sm font-bold">Chat on WhatsApp</span>
          </motion.a>
        ) : null}
      </AnimatePresence>

      {/* Floating dock — stays above the curtain menu so "More" can close it */}
      <motion.nav
        aria-label="Quick actions"
        initial={{ y: 120, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1.1, type: "spring", stiffness: 260, damping: 26 }}
        className="fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-[55] mx-auto flex h-16 max-w-md items-center rounded-full bg-maroon-950/90 px-1.5 text-ivory shadow-[0_20px_50px_-16px_rgba(43,10,17,.8)] ring-1 ring-gold/25 backdrop-blur-xl lg:hidden"
      >
        <Link href="/" className={item} aria-current={active === "home" ? "page" : undefined} onClick={() => navMenu.set(false)}>
          {pill("home")}
          <House className={`relative h-5 w-5 ${active === "home" ? "text-gold" : "text-ivory/80"}`} aria-hidden />
          <span className="relative">Home</span>
        </Link>
        <Link href="/menu" className={item} aria-current={active === "menu" ? "page" : undefined} onClick={() => navMenu.set(false)}>
          {pill("menu")}
          <UtensilsCrossed className={`relative h-5 w-5 ${active === "menu" ? "text-gold" : "text-ivory/80"}`} aria-hidden />
          <span className="relative">Menu</span>
        </Link>

        <a href={site.phoneHref} aria-label={`Call ${site.phone}`} className="relative mx-1 -mt-7 flex h-[3.9rem] w-[3.9rem] shrink-0 items-center justify-center">
          <span className="absolute inset-0 animate-ping rounded-full bg-gold/30 [animation-duration:2.4s]" aria-hidden />
          <motion.span
            whileTap={{ scale: 0.9 }}
            className="relative flex h-full w-full items-center justify-center rounded-full bg-gradient-to-b from-gold-light to-gold text-maroon-950 shadow-[0_12px_26px_-8px_rgba(186,145,79,.9)] ring-4 ring-maroon-950"
          >
            <Phone className="h-6 w-6" aria-hidden />
          </motion.span>
        </a>

        <a href={wa} target="_blank" rel="noopener noreferrer" className={item}>
          <WhatsAppIcon className="relative h-5 w-5 text-[#5ee08f]" />
          <span className="relative">WhatsApp</span>
        </a>
        <button
          type="button"
          onClick={() => navMenu.toggle()}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className={item}
        >
          {pill("more")}
          {open ? (
            <X className="relative h-5 w-5 text-gold" aria-hidden />
          ) : (
            <LayoutGrid className="relative h-5 w-5 text-ivory/80" aria-hidden />
          )}
          <span className="relative">{open ? "Close" : "More"}</span>
        </button>
      </motion.nav>
    </>
  );
}
