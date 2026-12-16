"use client";

import Link from "next/link";
import { AnimatePresence, motion, useDragControls } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { ChevronUp, ClipboardList, Trash2, X } from "lucide-react";
import { useSelection } from "@/lib/selection";
import type { AddedDetail } from "@/lib/menuEvents";
import { whatsappLink } from "@/lib/site";
import { DietMark, WhatsAppIcon } from "@/components/ui/Icons";

type Flyer = { id: number; x: number; y: number };

/**
 * Floating "My Menu" tray: a gold dot flies from each Add button into it,
 * a toast confirms the dish, and the tray opens into a sheet.
 */
export function MyMenuTray() {
  const selection = useSelection();
  const count = selection.items.length;
  const [open, setOpen] = useState(false);
  const [flyers, setFlyers] = useState<Flyer[]>([]);
  const [toast, setToast] = useState<{ id: number; text: string } | null>(null);
  const trayRef = useRef<HTMLButtonElement>(null);
  const [target, setTarget] = useState({ x: 0, y: 0 });
  const drag = useDragControls();

  useEffect(() => {
    let n = 0;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const onAdd = (e: Event) => {
      const { x, y, name, added } = (e as CustomEvent<AddedDetail>).detail;
      const id = ++n;
      const r = trayRef.current?.getBoundingClientRect();
      setTarget(r ? { x: r.left + 28, y: r.top + r.height / 2 } : { x: window.innerWidth / 2, y: window.innerHeight - 60 });
      if (added) setFlyers((f) => [...f, { id, x, y }]);
      setToast({ id, text: added ? `${name} added to your menu` : `${name} removed` });
      clearTimeout(timer);
      timer = setTimeout(() => setToast(null), 2200);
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
    "Hello ARK Caterers! I'd like a quote for these dishes:",
    ...selection.items.map((d, i) => `${i + 1}. ${d.name}`),
    "",
    "Event date: ",
    "Number of guests: ",
    "Location: ",
  ].join("\n");

  const veg = selection.items.filter((d) => d.diet === "veg").length;

  return (
    <>
      {/* Flying dots */}
      <div className="pointer-events-none fixed inset-0 z-[65]" aria-hidden>
        <AnimatePresence>
          {flyers.map((f) => (
            <motion.span
              key={f.id}
              className="absolute left-0 top-0 h-4 w-4 rounded-full bg-gold shadow-[0_0_0_4px_rgba(184,147,82,.25)]"
              initial={{ x: f.x - 8, y: f.y - 8, scale: 1, opacity: 1 }}
              animate={{
                x: [f.x - 8, (f.x + target.x) / 2, target.x - 8],
                y: [f.y - 8, Math.min(f.y, target.y) - 140, target.y - 8],
                scale: [1, 1.3, 0.5],
              }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.75, ease: [0.45, 0, 0.2, 1] }}
              onAnimationComplete={() => setFlyers((all) => all.filter((x) => x.id !== f.id))}
            />
          ))}
        </AnimatePresence>
      </div>

      {/* Tray + toast */}
      <div className="pointer-events-none fixed inset-x-0 bottom-20 z-40 flex flex-col items-center gap-2 px-4 lg:bottom-8">
        <AnimatePresence>
          {toast ? (
            <motion.p
              key={toast.id}
              role="status"
              initial={{ opacity: 0, y: 12, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
              className="rounded-full bg-ember px-4 py-2 text-xs font-medium text-ivory shadow-lg"
            >
              {toast.text}
            </motion.p>
          ) : null}
        </AnimatePresence>
        <AnimatePresence>
          {count > 0 ? (
            <motion.button
              ref={trayRef}
              type="button"
              onClick={() => setOpen(true)}
              initial={{ y: 80, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 80, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 28 }}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.97 }}
              className="pointer-events-auto flex items-center gap-4 rounded-full bg-maroon py-2.5 pl-2.5 pr-5 text-ivory shadow-[0_24px_60px_-18px_rgba(0,0,0,.65)] ring-1 ring-gold/50"
              aria-label={`Open my menu, ${count} dishes`}
            >
              <motion.span
                key={count}
                initial={{ scale: 1.5 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 500, damping: 15 }}
                className="flex h-11 w-11 items-center justify-center rounded-full bg-gold font-display text-xl font-bold text-maroon-950"
              >
                {count}
              </motion.span>
              <span className="text-left leading-tight">
                <span className="block text-sm font-semibold">My Menu</span>
                <span className="block text-[0.7rem] text-ivory/70">
                  {veg} veg · {count - veg} non-veg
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
                <div className="pattern-arch absolute inset-0 opacity-[0.08]" aria-hidden />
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
              <ul className="flex-1 overflow-y-auto px-6 py-2">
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
                        <p className="font-display text-xl font-semibold leading-tight text-maroon">{d.name}</p>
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
                {!count ? <li className="py-12 text-center text-ember-soft">Your menu is empty. Add a few dishes!</li> : null}
              </ul>
              <div className="space-y-3 border-t border-gold/30 bg-cream p-6">
                <Link
                  href="/contact#enquiry"
                  onClick={() => setOpen(false)}
                  className="sheen flex w-full items-center justify-center rounded-full bg-maroon py-3.5 font-semibold text-ivory transition hover:bg-burgundy"
                >
                  Request a quote for this menu
                </Link>
                <a
                  href={whatsappLink(waMessage)}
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
