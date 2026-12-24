"use client";

import Link from "next/link";
import { AnimatePresence, motion, useDragControls } from "motion/react";
import { useEffect, useState } from "react";
import { Check, ChevronUp, ClipboardList, Trash2, X } from "lucide-react";
import { useSelection } from "@/lib/selection";
import type { AddedDetail } from "@/lib/menuEvents";
import { isPackage } from "@/data/packages";
import { useSite } from "@/components/SiteProvider";
import { whatsappLink } from "@/lib/content";
import { DietMark, WhatsAppIcon } from "@/components/ui/Icons";

/**
 * Floating "My Menu" tray: its count zooms in on every add, a tick message
 * slides in to confirm, and the tray opens into a sheet.
 */
export function MyMenuTray() {
  const site = useSite();
  const selection = useSelection();
  const count = selection.items.length;
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState<{ id: number; text: string; added: boolean } | null>(null);
  const drag = useDragControls();

  useEffect(() => {
    let n = 0;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const onAdd = (e: Event) => {
      const { name, added } = (e as CustomEvent<AddedDetail>).detail;
      const id = ++n;
      setToast({ id, text: added ? `${name} added to your menu` : `${name} removed`, added });
      clearTimeout(timer);
      timer = setTimeout(() => setToast(null), 3500);
    };
    window.addEventListener("ark:menu-add", onAdd);
    return () => {
      window.removeEventListener("ark:menu-add", onAdd);
      clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const waMessage = [
    "Hello ARK Caterers! I'd like a quote for this menu:",
    ...selection.items.map((d, i) => `${i + 1}. ${d.name}`),
    "",
    "Event date: ",
    "Number of guests: ",
    "Location: ",
  ].join("\n");

  const packs = selection.items.filter((d) => isPackage(d.id)).length;
  const dishes = count - packs;
  const summary = [
    packs ? `${packs} package${packs === 1 ? "" : "s"}` : null,
    dishes ? `${dishes} dish${dishes === 1 ? "" : "es"}` : null,
  ]
    .filter(Boolean)
    .join(" · ");

  return (
    <>
      {/* Confirmation message: slides up on phones, in from the right on desktop */}
      <div className="pointer-events-none fixed inset-x-4 bottom-[9.75rem] z-[41] flex justify-center lg:inset-x-auto lg:bottom-28 lg:right-8" role="status">
        <AnimatePresence mode="popLayout">
          {toast ? (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 40, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, transition: { duration: 0.2 } }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-auto flex w-full max-w-sm items-center gap-3 rounded-2xl bg-cream py-3 pl-4 pr-3 text-sm font-semibold text-ember shadow-[0_20px_50px_-16px_rgba(0,0,0,.5)] ring-1 ring-gold/40 lg:w-[22rem]"
            >
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 500, damping: 20, delay: 0.12 }}
                className="theme-keep flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-maroon text-ivory"
              >
                {toast.added ? <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden /> : <X className="h-3.5 w-3.5" aria-hidden />}
              </motion.span>
              <span className="min-w-0 flex-1 leading-snug">{toast.text}</span>
              {count ? (
                <button type="button" onClick={() => setOpen(true)} className="shrink-0 rounded-full px-3 py-2 text-burgundy transition hover:bg-maroon/10 active:scale-95">
                  View
                </button>
              ) : null}
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>

      {/* Tray */}
      <div className="pointer-events-none fixed inset-x-0 bottom-20 z-40 flex flex-col items-center px-4 lg:bottom-8">
        <AnimatePresence>
          {count > 0 ? (
            <motion.button
              type="button"
              onClick={() => setOpen(true)}
              initial={{ y: 80, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 80, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 28 }}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.95 }}
              className="pointer-events-auto flex items-center gap-4 rounded-full bg-maroon py-2.5 pl-2.5 pr-5 text-ivory shadow-[0_24px_60px_-18px_rgba(0,0,0,.65)] ring-1 ring-gold/50"
              aria-label={`Open my menu, ${summary}`}
            >
              <motion.span
                key={count}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 500, damping: 18 }}
                className="flex h-11 w-11 items-center justify-center rounded-full bg-gold font-display text-xl font-bold text-maroon-950"
              >
                {count}
              </motion.span>
              <span className="text-left leading-tight">
                <span className="block text-sm font-semibold">My Menu</span>
                <span className="block text-[0.7rem] text-ivory/70">
                  {summary}
                </span>
              </span>
              <ChevronUp className="h-4 w-4 text-gold" aria-hidden />
            </motion.button>
          ) : null}
        </AnimatePresence>
      </div>

      {/* Sheet */}
      <AnimatePresence>
        {open ? (
          <div className="fixed inset-0 z-[70]" role="dialog" aria-modal="true" aria-label="My menu">
            <motion.button
              type="button"
              aria-label="Close"
              onClick={() => setOpen(false)}
              className="absolute inset-0 bg-maroon-950/60 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />
            <motion.div
              className="absolute inset-x-0 bottom-0 flex max-h-[88vh] flex-col overflow-hidden rounded-t-[2rem] bg-ivory shadow-2xl sm:inset-x-auto sm:bottom-6 sm:right-6 sm:top-6 sm:max-h-none sm:w-[420px] sm:rounded-[2rem]"
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", stiffness: 260, damping: 32 }}
              drag="y"
              dragListener={false}
              dragControls={drag}
              dragConstraints={{ top: 0, bottom: 0 }}
              dragElastic={{ top: 0, bottom: 0.6 }}
              onDragEnd={(_, info) => {
                if (info.offset.y > 120) setOpen(false);
              }}
            >
              <div className="relative touch-none bg-maroon px-6 pb-6 pt-4 text-ivory" onPointerDown={(e) => drag.start(e)}>
                <span className="mx-auto mb-4 block h-1.5 w-12 rounded-full bg-ivory/30 sm:hidden" aria-hidden />
                <div className="relative flex items-center justify-between">
                  <div>
                    <p className="eyebrow text-[0.6rem] text-gold">Your shortlist</p>
                    <p className="flex items-center gap-2 font-display text-3xl">
                      <ClipboardList className="h-6 w-6 text-gold" aria-hidden /> My Menu
                    </p>
                  </div>
                  <button type="button" onClick={() => setOpen(false)} className="rounded-full p-2 hover:bg-white/10" aria-label="Close my menu">
                    <X className="h-5 w-5" />
                  </button>
                </div>
              </div>
              <ul data-lenis-prevent className="flex-1 overflow-y-auto overscroll-contain px-6 py-2">
                <AnimatePresence initial={false}>
                  {selection.items.map((d) => (
                    <motion.li
                      key={d.id}
                      layout
                      initial={{ opacity: 0, x: 30 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -40, height: 0, paddingTop: 0, paddingBottom: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="flex items-center gap-3 overflow-hidden border-b border-gold/20 py-4"
                    >
                      <DietMark diet={d.diet} />
                      <div className="min-w-0 flex-1">
                        <p className="font-display text-xl lining-nums font-semibold leading-tight text-maroon">{d.name}</p>
                        <p className="text-xs text-ember-soft">{d.category}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => selection.remove(d.id)}
                        className="rounded-full p-2 text-ember-soft transition hover:bg-maroon/10 hover:text-maroon"
                        aria-label={`Remove ${d.name}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </motion.li>
                  ))}
                </AnimatePresence>
                {!count ? <li className="py-12 text-center text-ember-soft">Your menu is empty. Choose a package or add a few dishes.</li> : null}
              </ul>
              <div className="space-y-3 border-t border-gold/30 bg-cream p-6">
                <Link
                  href="/contact#enquiry"
                  onClick={() => setOpen(false)}
                  className="sheen flex w-full items-center justify-center rounded-full bg-maroon py-3.5 font-semibold text-ivory transition hover:bg-burgundy dark:bg-gold dark:text-maroon-950 dark:hover:bg-gold-light"
                >
                  Request a quote for this menu
                </Link>
                <a
                  href={whatsappLink(site, waMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#1f9d55] py-3.5 font-semibold text-white transition hover:brightness-110"
                >
                  <WhatsAppIcon className="h-5 w-5" /> Send on WhatsApp
                </a>
                <button type="button" onClick={selection.clear} className="w-full py-1 text-sm text-ember-soft hover:text-maroon">
                  Clear all
                </button>
              </div>
            </motion.div>
          </div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
