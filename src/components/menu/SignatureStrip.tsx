"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { useRef } from "react";
import { ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { menuPhoto } from "@/data/images";
import { sized } from "@/lib/content";
import { dishId } from "@/data/menu";
import { useMenu } from "./MenuData";
import { DietMark } from "@/components/ui/Icons";
import { ease } from "@/components/motion/tokens";
import { useDragScroll } from "@/lib/useDragScroll";
import { AddButton } from "./AddButton";

/** Swipeable, mouse-draggable (scroll-snap) row of the chef's signature dishes. */
export function SignatureStrip() {
  const signatures = useMenu().categories.flatMap((c) => c.dishes.filter((d) => d.signature).map((d) => ({ dish: d, cat: c })));
  const rail = useRef<HTMLUListElement>(null);
  useDragScroll(rail);
  const nudge = (dir: 1 | -1) => rail.current?.scrollBy({ left: dir * rail.current.clientWidth * 0.8, behavior: "smooth" });

  if (!signatures.length) return null;
  return (
    <section aria-labelledby="sig-title" className="py-12 md:py-20">
      <div className="mx-auto flex max-w-7xl items-end justify-between gap-4 px-5 lg:px-8">
        <div>
          <p className="eyebrow text-[0.62rem] text-gold-deep">Chef&apos;s signatures</p>
          <h2 id="sig-title" className="mt-1.5 text-[2rem] leading-[1.05] text-maroon md:text-5xl">
            Guests ask for these <span className="italic text-burgundy">by name</span>
          </h2>
        </div>
        <div className="hidden shrink-0 gap-2 md:flex">
          <button type="button" onClick={() => nudge(-1)} aria-label="Previous dishes" className="flex h-11 w-11 items-center justify-center rounded-full text-maroon ring-1 ring-maroon/30 transition hover:bg-maroon hover:text-ivory">
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button type="button" onClick={() => nudge(1)} aria-label="Next dishes" className="flex h-11 w-11 items-center justify-center rounded-full text-maroon ring-1 ring-maroon/30 transition hover:bg-maroon hover:text-ivory">
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      <ul
        ref={rail}
        className="no-scrollbar mt-6 flex cursor-grab select-none snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto scroll-smooth px-5 pb-4 md:mt-10 md:gap-5 lg:scroll-px-[max(2rem,calc((100vw-80rem)/2+2rem))] lg:px-[max(2rem,calc((100vw-80rem)/2+2rem))]"
      >
        {signatures.map(({ dish, cat }, i) => (
          <motion.li
            key={dishId(cat.id, dish)}
            className="group relative flex w-[72vw] max-w-[300px] shrink-0 snap-start flex-col overflow-hidden rounded-[1.5rem] bg-maroon text-ivory shadow-[0_24px_40px_-28px_rgba(52,12,20,.8)]"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            transition={{ duration: 0.7, ease, delay: Math.min(i, 4) * 0.06 }}
          >
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src={sized(menuPhoto(cat.image).src, 600)}
                alt={menuPhoto(cat.image).alt}
                fill
                sizes="300px"
                className="object-cover transition duration-[1.2s] group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-maroon via-maroon/10 to-transparent" />
              <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-gold px-2.5 py-1 text-[0.58rem] font-bold uppercase tracking-wider text-maroon-950">
                <Sparkles className="h-3 w-3" aria-hidden /> Signature
              </span>
            </div>
            <div className="flex flex-1 flex-col p-4 pt-1">
              <p className="eyebrow text-[0.55rem] text-gold">{cat.title}</p>
              <h3 className="mt-1.5 flex items-start gap-2 text-[1.35rem] leading-[1.1]">
                <span className="mt-1 inline-flex rounded-[4px] bg-ivory p-[2px]"><DietMark diet={dish.diet} /></span>
                {dish.name}
              </h3>
              <p className="mt-2 line-clamp-2 text-[0.82rem] leading-relaxed text-ivory/70">{dish.description}</p>
              <div className="mt-auto flex items-center justify-between gap-3 pt-4">
                <span className="text-[0.7rem] text-gold-light">{dish.note ?? "Made fresh on the day"}</span>
                <AddButton id={dishId(cat.id, dish)} name={dish.name} category={cat.title} diet={dish.diet} tone="dark" size="sm" />
              </div>
            </div>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}
