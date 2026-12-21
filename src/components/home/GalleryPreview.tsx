"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion } from "motion/react";
import { MoveHorizontal } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ease } from "@/components/motion/tokens";

type Tile = { src: string; alt: string; caption: string; w: string; ratio: string; y: string; poster?: boolean };

/** Serving photos and dish medallions, with ARK posters (from /public/gallery) in between. */
const tiles: Tile[] = [
  { src: "/photos/arch-hall.webp", alt: "The dining hall, guests seated at banana-leaf tables", caption: "The hall, ready", w: "w-[15rem] sm:w-[19rem]", ratio: "aspect-[1102/1282]", y: "mt-0" },
  { src: "/gallery/poster-book-now.webp", alt: "Book Now poster: Mutton and Chicken Biriyani packages", caption: "Book now", w: "w-[13rem] sm:w-[17rem]", ratio: "aspect-[4/5]", y: "mt-10", poster: true },
  { src: "/photos/med-chicken65.webp", alt: "Chicken 65 on a banana leaf", caption: "Chicken 65", w: "w-[11rem] sm:w-[13rem]", ratio: "aspect-square", y: "mt-16" },
  { src: "/gallery/poster-biriyani-feast.webp", alt: "A Royal Feast of Biriyani poster", caption: "A royal feast of biriyani", w: "w-[13rem] sm:w-[17rem]", ratio: "aspect-[3/4]", y: "mt-2", poster: true },
  { src: "/photos/arch-biriyani.webp", alt: "Biriyani served from a steel basin", caption: "Biriyani, hot from the basin", w: "w-[13rem] sm:w-[16rem]", ratio: "aspect-[760/1212]", y: "mt-6" },
  { src: "/gallery/poster-royal-biriyani.webp", alt: "Our Signature Royal Biriyani poster", caption: "Our signature biriyani", w: "w-[13rem] sm:w-[17rem]", ratio: "aspect-[4/5]", y: "mt-20", poster: true },
  { src: "/photos/med-raita.webp", alt: "Onion raita on a banana leaf", caption: "Onion raita", w: "w-[10rem] sm:w-[12rem]", ratio: "aspect-square", y: "mt-28" },
  { src: "/photos/arch-halwa.webp", alt: "Bread halwa served first on the leaf", caption: "Halwa, served first", w: "w-[13rem] sm:w-[16rem]", ratio: "aspect-[762/1212]", y: "mt-2" },
  { src: "/gallery/poster-on-the-leaf.webp", alt: "On the Leaf poster: every item served fresh on your banana leaf", caption: "The ARK way, on the leaf", w: "w-[13rem] sm:w-[17rem]", ratio: "aspect-[4/5]", y: "mt-12", poster: true },
  { src: "/photos/med-brinjal.webp", alt: "Brinjal gravy on a banana leaf", caption: "Brinjal gravy", w: "w-[11rem] sm:w-[13rem]", ratio: "aspect-square", y: "mt-20" },
  { src: "/photos/arch-sides.webp", alt: "Sides served from steel buckets", caption: "Sides from the bucket", w: "w-[13rem] sm:w-[16rem]", ratio: "aspect-[762/1212]", y: "mt-8" },
  { src: "/gallery/poster-grand-opening.webp", alt: "ARK Caterers Now Open, Grand Opening poster", caption: "Now open", w: "w-[13rem] sm:w-[17rem]", ratio: "aspect-[3/4]", y: "mt-0", poster: true },
  { src: "/photos/med-halwa.webp", alt: "Bread halwa on a banana leaf", caption: "Bread halwa", w: "w-[10rem] sm:w-[12rem]", ratio: "aspect-square", y: "mt-24" },
  { src: "/gallery/poster-we-are-open.webp", alt: "We're Open poster: a royal kitchen for every celebration", caption: "We're open", w: "w-[13rem] sm:w-[17rem]", ratio: "aspect-[4/5]", y: "mt-6", poster: true },
];

export function GalleryPreview() {
  const box = useRef<HTMLDivElement>(null);
  return (
    <section className="overflow-hidden bg-ivory py-24 lg:py-36">
      <div className="mx-auto flex max-w-[1500px] flex-col justify-between gap-8 px-5 sm:px-8 lg:flex-row lg:items-end">
        <SectionHeading align="left" index="06" eyebrow="Gallery" title="A feast for the eyes." />
        <div className="flex items-center gap-5">
          <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.22em] text-maroon/50">
            <MoveHorizontal className="h-4 w-4" aria-hidden /> Drag to explore
          </span>
          <ButtonLink href="/gallery" variant="outline-dark">
            Full gallery
          </ButtonLink>
        </div>
      </div>

      <div ref={box} className="mt-14 cursor-grab overflow-visible active:cursor-grabbing">
        <motion.ul
          drag="x"
          dragConstraints={box}
          dragElastic={0.12}
          dragTransition={{ power: 0.25, timeConstant: 260 }}
          className="flex w-max gap-6 px-5 sm:gap-10 sm:px-8 lg:pl-[max(2rem,calc((100vw-1500px)/2+2rem))]"
        >
          {tiles.map((t, i) => (
            <motion.li
              key={t.src}
              className={`${t.w} ${t.y} shrink-0 select-none`}
              initial={{ opacity: 0, y: 60, rotate: i % 2 ? 4 : -4 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true, margin: "0px 0px -10% 0px" }}
              transition={{ duration: 1, ease, delay: Math.min(i, 6) * 0.07 }}
            >
              <motion.div whileHover={{ y: -10, rotate: i % 2 ? 2 : -2 }} transition={{ type: "spring", stiffness: 260, damping: 18 }}>
                <div
                  className={`relative ${t.ratio} ${
                    t.poster ? "overflow-hidden rounded-[1.4rem] shadow-[0_26px_40px_-24px_rgba(43,10,17,.55)] ring-1 ring-gold/40" : ""
                  }`}
                >
                  <Image
                    src={t.src}
                    alt={t.alt}
                    fill
                    draggable={false}
                    sizes="20rem"
                    className={`pointer-events-none ${
                      t.poster ? "object-cover object-top" : "object-contain drop-shadow-[0_20px_24px_rgba(43,10,17,.18)]"
                    }`}
                  />
                </div>
                <p className="mt-4 flex items-center gap-2 text-sm font-bold text-maroon">
                  <span className="text-xs tabular-nums text-gold-deep">{String(i + 1).padStart(2, "0")}</span>
                  {t.caption}
                </p>
              </motion.div>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
