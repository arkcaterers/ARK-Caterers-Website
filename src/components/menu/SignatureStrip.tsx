"use client";

import Image from "next/image";
import { motion, useMotionValue, animate } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { img } from "@/data/images";
import { dishId, menu } from "@/data/menu";
import { DietMark } from "@/components/ui/Icons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AddButton } from "./AddButton";

const signatures = menu.flatMap((c) => c.dishes.filter((d) => d.signature).map((d) => ({ dish: d, cat: c })));

/** Draggable carousel of the chef's signature dishes. */
export function SignatureStrip() {
  const track = useRef<HTMLDivElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const [limit, setLimit] = useState(0);

  useEffect(() => {
    const measure = () => {
      if (track.current && viewport.current) setLimit(Math.max(0, track.current.scrollWidth - viewport.current.clientWidth));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const nudge = (dir: 1 | -1) => {
    const step = (viewport.current?.clientWidth ?? 600) * 0.8;
    const next = Math.min(0, Math.max(-limit, x.get() - dir * step));
    animate(x, next, { type: "spring", stiffness: 160, damping: 26 });
  };

  return (
    <section className="overflow-hidden py-16 sm:py-24 lg:py-28">
      <div className="mx-auto flex max-w-7xl flex-wrap items-end justify-between gap-6 px-5 lg:px-8">
        <SectionHeading align="left" eyebrow="Chef's signatures" title="Dishes our guests ask for by name" className="!mx-0" />
        <div className="hidden gap-2 sm:flex">
          <button type="button" onClick={() => nudge(-1)} aria-label="Previous dishes" className="flex h-12 w-12 items-center justify-center rounded-full text-maroon ring-1 ring-maroon/30 transition hover:bg-maroon hover:text-ivory">
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button type="button" onClick={() => nudge(1)} aria-label="Next dishes" className="flex h-12 w-12 items-center justify-center rounded-full text-maroon ring-1 ring-maroon/30 transition hover:bg-maroon hover:text-ivory">
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div ref={viewport} className="mx-auto mt-8 max-w-7xl px-5 sm:mt-12 lg:px-8">
        <motion.div
          ref={track}
          drag="x"
          dragConstraints={{ left: -limit, right: 0 }}
          dragElastic={0.12}
          style={{ x }}
          className="flex cursor-grab gap-4 active:cursor-grabbing sm:gap-5"
        >
          {signatures.map(({ dish, cat }, i) => (
            <motion.article
              key={dishId(cat.id, dish)}
              className="group relative w-[74vw] max-w-[320px] shrink-0 overflow-hidden rounded-[1.6rem] sm:rounded-[2rem] bg-maroon text-ivory"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: Math.min(i, 4) * 0.08 }}
            >
              <div className="relative aspect-[16/11] overflow-hidden sm:aspect-[4/3]">
                <Image
                  src={img[cat.image].src + "&w=700"}
                  alt={img[cat.image].alt}
                  fill
                  draggable={false}
                  sizes="320px"
                  className="pointer-events-none object-cover transition duration-[1.2s] group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-maroon via-transparent" />
                <span className="absolute left-4 top-4 inline-flex items-center gap-1 rounded-full bg-gold px-2.5 py-1 text-[0.62rem] font-bold uppercase tracking-wider text-maroon-950">
                  <Sparkles className="h-3 w-3" aria-hidden /> Signature
                </span>
              </div>
              <div className="p-5 sm:p-6">
                <p className="eyebrow text-[0.58rem] text-gold">{cat.title}</p>
                <h3 className="mt-2 flex items-center gap-2 text-[1.4rem] leading-tight sm:text-[1.7rem]">
                  <span className="rounded-[4px] bg-ivory p-[2px]"><DietMark diet={dish.diet} /></span>
                  {dish.name}
                </h3>
                <p className="mt-2 line-clamp-2 text-sm sm:line-clamp-3 leading-relaxed text-ivory/70">{dish.description}</p>
                <div className="mt-4 flex items-center justify-between gap-3 sm:mt-5">
                  <span className="text-xs text-gold-light">{dish.note ?? "Made fresh on the day"}</span>
                  <AddButton id={dishId(cat.id, dish)} name={dish.name} category={cat.title} diet={dish.diet} tone="dark" size="sm" />
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
