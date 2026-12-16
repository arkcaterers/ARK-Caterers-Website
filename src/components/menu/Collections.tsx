"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { img } from "@/data/images";
import { menu, menuGroups } from "@/data/menu";
import { ease } from "@/components/motion/tokens";

/** Four big tiles that jump to each section of the menu. */
export function Collections() {
  return (
    <section aria-label="Menu collections" className="relative z-10 mx-auto -mt-10 max-w-7xl px-5 lg:-mt-14 lg:px-8">
      <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-5">
        {menuGroups.map((g, i) => {
          const count = menu.filter((c) => c.group === g.id).reduce((n, c) => n + c.dishes.length, 0);
          return (
            <motion.li
              key={g.id}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease, delay: 0.6 + i * 0.08 }}
            >
              <a
                href={`#group-${g.id}`}
                className="group relative block aspect-[4/5] overflow-hidden rounded-3xl shadow-[0_30px_60px_-30px_rgba(52,12,20,.7)] sm:aspect-[4/3] lg:aspect-[4/5]"
              >
                <Image
                  src={img[g.image].src + "&w=700"}
                  alt=""
                  fill
                  sizes="(min-width:1024px) 25vw, 50vw"
                  className="object-cover transition duration-[1.2s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-maroon-950/95 via-maroon/40 to-transparent transition duration-500 group-hover:via-maroon/60" />
                <div className="absolute inset-x-0 bottom-0 p-4 text-ivory sm:p-6">
                  <p className="eyebrow text-[0.55rem] text-gold sm:text-[0.62rem]">
                    0{i + 1} · {count} dishes
                  </p>
                  <h2 className="mt-2 font-display text-2xl leading-tight sm:text-3xl">{g.title}</h2>
                  <p className="mt-2 hidden max-h-0 overflow-hidden text-sm text-ivory/80 opacity-0 transition-all duration-500 group-hover:max-h-20 group-hover:opacity-100 sm:block">
                    {g.tagline}
                  </p>
                </div>
                <span className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-ivory/15 text-ivory backdrop-blur transition duration-500 group-hover:rotate-45 group-hover:bg-gold group-hover:text-maroon-950">
                  <ArrowUpRight className="h-5 w-5" aria-hidden />
                </span>
              </a>
            </motion.li>
          );
        })}
      </ul>
    </section>
  );
}
