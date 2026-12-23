"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion } from "motion/react";
import { MoveHorizontal } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useSite } from "@/components/SiteProvider";
import { ease } from "@/components/motion/tokens";

/** Sizes and heights that repeat, so the row looks hand-placed. */
const shapes = [
  { w: "w-56 sm:w-64", ratio: "aspect-[3/4]", y: "" },
  { w: "w-72 sm:w-96", ratio: "aspect-[4/3]", y: "mt-14" },
  { w: "w-60 sm:w-72", ratio: "aspect-square", y: "mt-4" },
];

export function GalleryPreview({ index = "06" }: { index?: string }) {
  const { gallery, galleryHome } = useSite();
  const tiles = gallery.filter((g) => g.home).slice(0, 12);
  const box = useRef<HTMLDivElement>(null);
  return (
    <section className="overflow-hidden bg-ivory py-24 lg:py-36">
      <div className="mx-auto flex max-w-[1500px] flex-col justify-between gap-8 px-5 sm:px-8 lg:flex-row lg:items-end">
        <SectionHeading align="left" index={index} eyebrow={galleryHome.eyebrow} title={galleryHome.title} />
        {tiles.length > 0 ? (
          <div className="flex items-center gap-5">
            <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.22em] text-maroon/50">
              <MoveHorizontal className="h-4 w-4" aria-hidden /> Drag to explore
            </span>
            <ButtonLink href="/gallery" variant="outline-dark">
              {galleryHome.button}
            </ButtonLink>
          </div>
        ) : (
          <p className="text-base text-maroon/70">{galleryHome.empty}</p>
        )}
      </div>

      {tiles.length > 0 ? (
        <div ref={box} className="mt-14 cursor-grab overflow-visible active:cursor-grabbing">
          <motion.ul
            drag="x"
            dragConstraints={box}
            dragElastic={0.12}
            dragTransition={{ power: 0.25, timeConstant: 260 }}
            className="flex w-max gap-6 px-5 sm:gap-10 sm:px-8 lg:pl-[max(2rem,calc((100vw-1500px)/2+2rem))]"
          >
            {tiles.map((t, i) => {
              const shape = shapes[i % shapes.length];
              return (
              <motion.li
                key={t.id || i}
                className={`${shape.w} ${shape.y} shrink-0 select-none`}
                initial={{ opacity: 0, y: 60, rotate: i % 2 ? 4 : -4 }}
                whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                transition={{ duration: 1, ease, delay: Math.min(i, 6) * 0.07 }}
              >
                <motion.div whileHover={{ y: -10, rotate: i % 2 ? 2 : -2 }} transition={{ type: "spring", stiffness: 260, damping: 18 }}>
                  <div
                    className={`relative ${shape.ratio} overflow-hidden rounded-[1.4rem] shadow-[0_26px_40px_-24px_rgba(43,10,17,.55)] ring-1 ring-gold/40`}
                  >
                    <Image
                      src={t.photo.src}
                      alt={t.photo.alt}
                      fill
                      draggable={false}
                      sizes="20rem"
                      className="pointer-events-none object-cover"
                    />
                  </div>
                  <p className="mt-4 flex items-center gap-2 text-sm font-bold text-maroon">
                    <span className="text-xs tabular-nums text-gold-deep">{String(i + 1).padStart(2, "0")}</span>
                    {t.photo.alt}
                  </p>
                </motion.div>
              </motion.li>
              );
            })}
          </motion.ul>
        </div>
      ) : null}
    </section>
  );
}
