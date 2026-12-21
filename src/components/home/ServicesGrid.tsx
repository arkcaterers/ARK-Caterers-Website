"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import { ArrowUpRight, Check, Plus } from "lucide-react";
import { services } from "@/data/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ease } from "@/components/motion/tokens";

/** ARK's own photos for each service (all food on the banana leaf). */
const photos: Record<string, { src: string; alt: string }> = {
  weddings: { src: "/photos/arch-hall.webp", alt: "Guests at long tables being served on banana leaves" },
  "family-functions": { src: "/photos/arch-halwa.webp", alt: "Bread halwa being served first on the leaf" },
  "corporate-events": { src: "/photos/arch-sides.webp", alt: "Sides served from steel buckets onto banana leaves" },
  "daily-meals": { src: "/photos/leaf-meal.webp", alt: "A biriyani meal with sides on a banana leaf" },
  "biryani-orders": { src: "/photos/arch-biriyani.webp", alt: "Biriyani served from a steel basin" },
  "live-counters": { src: "/photos/med-halwa.webp", alt: "Bread halwa on a banana leaf" },
};

export function ServicesGrid() {
  const [hover, setHover] = useState<string | null>(null);
  const [open, setOpen] = useState<string | null>(services[0].slug);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 180, damping: 22, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 180, damping: 22, mass: 0.6 });

  return (
    <section className="relative bg-cream py-24 lg:py-36">
      <div className="grain absolute inset-0 opacity-50" aria-hidden />
      <div className="relative mx-auto max-w-[1500px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            align="left"
            index="02"
            eyebrow="What we cater"
            title="Every occasion, one royal kitchen."
          />
          <p className="max-w-sm text-ember-soft lg:pb-3">
            From the wedding muhurtham to a Monday office lunch, the same care goes onto every leaf.
          </p>
        </div>

        {/* Desktop: hover list with a floating photo that follows the cursor */}
        <div
          className="relative mt-16 hidden border-b border-maroon/15 lg:block"
          onPointerMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            x.set(e.clientX - r.left);
            y.set(e.clientY - r.top);
          }}
          onPointerLeave={() => setHover(null)}
        >
          <motion.div
            className="pointer-events-none absolute left-0 top-0 z-20 h-[300px] w-[240px]"
            style={{ x: sx, y: sy, translateX: "-50%", translateY: "-60%" }}
            animate={{ opacity: hover ? 1 : 0, scale: hover ? 1 : 0.6, rotate: hover ? -4 : 6 }}
            transition={{ duration: 0.45, ease }}
            aria-hidden
          >
            <AnimatePresence mode="popLayout">
              {hover ? (
                <motion.div
                  key={hover}
                  className="absolute inset-0"
                  initial={{ clipPath: "inset(100% 0 0 0)" }}
                  animate={{ clipPath: "inset(0% 0 0 0)" }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5, ease }}
                >
                  <Image src={photos[hover].src} alt="" fill sizes="240px" className="object-contain drop-shadow-[0_24px_30px_rgba(43,10,17,.35)]" />
                </motion.div>
              ) : null}
            </AnimatePresence>
          </motion.div>

          {services.map((s, i) => (
            <Link
              key={s.slug}
              href={`/services#${s.slug}`}
              onPointerEnter={() => setHover(s.slug)}
              onFocus={() => setHover(s.slug)}
              className="theme-keep-hover group relative grid grid-cols-[6rem_1fr_minmax(0,26rem)_4rem] items-center gap-6 overflow-hidden border-t border-maroon/15 py-8"
            >
              <span className="absolute inset-0 origin-bottom scale-y-0 bg-maroon transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-y-100" aria-hidden />
              <span className="relative pl-2 text-sm font-extrabold tabular-nums text-gold-deep transition-colors duration-500 group-hover:text-gold">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="relative font-display text-[3.4rem] leading-none tracking-[-0.03em] text-maroon transition-all duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-x-4 group-hover:italic group-hover:text-ivory">
                {s.title}
              </h3>
              <p className="relative text-[0.95rem] leading-relaxed text-ember-soft transition-colors duration-500 group-hover:text-ivory/75">
                {s.short}
              </p>
              <span className="relative flex h-14 w-14 items-center justify-center rounded-full border border-maroon/20 text-maroon transition-all duration-500 group-hover:rotate-45 group-hover:border-gold group-hover:bg-gold group-hover:text-maroon-950">
                <ArrowUpRight className="h-5 w-5" aria-hidden />
              </span>
            </Link>
          ))}
        </div>

        {/* Mobile & tablet: tap a row to open it */}
        <ul className="mt-12 border-b border-maroon/15 lg:hidden">
          {services.map((s, i) => {
            const isOpen = open === s.slug;
            return (
              <li key={s.slug} className="border-t border-maroon/15">
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : s.slug)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center gap-4 py-5 text-left"
                >
                  <span className="w-6 text-xs font-extrabold tabular-nums text-gold-deep">{String(i + 1).padStart(2, "0")}</span>
                  <span className={`flex-1 font-display text-[1.7rem] leading-tight tracking-tight text-maroon transition-all ${isOpen ? "italic" : ""}`}>
                    {s.title}
                  </span>
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-500 ${
                      isOpen ? "rotate-45 border-maroon bg-maroon text-gold" : "border-maroon/25 text-maroon"
                    }`}
                  >
                    <Plus className="h-4 w-4" aria-hidden />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.5, ease }}
                      className="overflow-hidden"
                    >
                      <div className="grid gap-5 pb-7 pl-10 sm:grid-cols-[1fr_9rem]">
                        <div>
                          <p className="leading-relaxed text-ember-soft">{s.short}</p>
                          <ul className="mt-4 space-y-2">
                            {s.points.slice(0, 3).map((pt) => (
                              <li key={pt} className="flex gap-2 text-sm text-ember">
                                <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" aria-hidden />
                                {pt}
                              </li>
                            ))}
                          </ul>
                          <Link href={`/services#${s.slug}`} className="link-draw mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-maroon">
                            Learn more <ArrowUpRight className="h-4 w-4" aria-hidden />
                          </Link>
                        </div>
                        <motion.div
                          className="relative hidden aspect-[3/4] sm:block"
                          initial={{ scale: 0.85, rotate: 6 }}
                          animate={{ scale: 1, rotate: -3 }}
                          transition={{ duration: 0.7, ease }}
                        >
                          <Image src={photos[s.slug].src} alt={photos[s.slug].alt} fill sizes="9rem" className="object-contain" />
                        </motion.div>
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
