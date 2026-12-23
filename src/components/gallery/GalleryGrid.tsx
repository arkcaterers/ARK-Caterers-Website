"use client";

import Image from "next/image";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { useEffect, useEffectEvent, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { useSite } from "@/components/SiteProvider";
import { ease } from "@/components/motion/tokens";

export function GalleryGrid() {
  const { gallery: photos, galleryGroups, galleryHome } = useSite();
  const gallery = photos.map((g, i) => ({ id: g.id || String(i), src: g.photo.src, alt: g.photo.alt, category: g.group, tall: g.tall }));
  // Only groups that have a photo
  const categories = ["All", ...galleryGroups.filter((c) => gallery.some((g) => g.category === c))];
  const [cat, setCat] = useState("All");
  const [open, setOpen] = useState<number | null>(null);
  const [dir, setDir] = useState(1);
  const items = gallery.filter((g) => cat === "All" || g.category === cat);

  const count = items.length;

  const step = (d: 1 | -1) => {
    setDir(d);
    setOpen((i) => (i === null ? i : (i + d + count) % count));
  };

  const onArrow = useEffectEvent(step);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") onArrow(1);
      if (e.key === "ArrowLeft") onArrow(-1);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const current = open !== null ? items[open] : null;

  if (gallery.length === 0) {
    return <p className="px-5 text-center font-display text-2xl text-maroon">{galleryHome.empty}</p>;
  }

  return (
    <div className="mx-auto max-w-7xl px-5 lg:px-8">
      <LayoutGroup id="gallery-tabs">
        <div role="tablist" aria-label="Filter photos" className="flex flex-wrap justify-center gap-2">
          {categories.map((c) => (
            <button
              key={c}
              role="tab"
              type="button"
              aria-selected={cat === c}
              onClick={() => setCat(c)}
              className={`relative rounded-full px-5 py-2.5 text-sm font-medium transition-colors ${cat === c ? "theme-keep text-ivory" : "text-maroon hover:text-burgundy"}`}
            >
              {cat === c ? (
                <motion.span layoutId="gallery-pill" className="absolute inset-0 rounded-full bg-maroon" transition={{ type: "spring", stiffness: 400, damping: 32 }} />
              ) : (
                <span className="absolute inset-0 rounded-full ring-1 ring-gold/50" />
              )}
              <span className="relative">{c}</span>
            </button>
          ))}
        </div>
      </LayoutGroup>

      <motion.ul layout className="mt-12 grid grid-flow-dense auto-rows-[220px] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {items.map((g, i) => {
            return (
              <motion.li
                key={g.id}
                layout
                className={g.tall ? "sm:row-span-2" : ""}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, ease, delay: Math.min(i, 8) * 0.03 }}
              >
                <button
                  type="button"
                  onClick={() => setOpen(i)}
                  className="group relative block h-full w-full overflow-hidden rounded-2xl"
                  aria-label={`Open photo: ${g.alt}`}
                >
                  <motion.div layoutId={`photo-${g.id}`} className="absolute inset-0">
                    <Image
                      src={g.src}
                      alt={g.alt}
                      fill
                      sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
                      className={`object-cover ${g.category === "Posters" ? "object-top" : ""} transition duration-[1.2s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-110`}
                    />
                  </motion.div>
                  <div className="theme-keep absolute inset-0 flex items-end justify-between bg-gradient-to-t from-maroon-950/85 via-maroon/10 to-transparent p-5 opacity-0 transition duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
                    <span className="translate-y-3 text-left transition duration-500 group-hover:translate-y-0">
                      <span className="eyebrow block text-[0.6rem] text-gold">{g.category}</span>
                      <span className="mt-1 line-clamp-2 block font-display text-lg leading-snug text-ivory">{g.alt}</span>
                    </span>
                    <span className="flex h-10 w-10 shrink-0 scale-50 items-center justify-center rounded-full bg-gold text-maroon-950 transition duration-500 group-hover:scale-100">
                      <Expand className="h-4 w-4" aria-hidden />
                    </span>
                  </div>
                </button>
              </motion.li>
            );
          })}
        </AnimatePresence>
      </motion.ul>

      <AnimatePresence>
        {current ? (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={current.alt}
            className="fixed inset-0 z-[70] flex items-center justify-center p-4"
            initial={{ opacity: 1 }}
            exit={{ opacity: 1 }}
          >
            <motion.button
              type="button"
              onClick={() => setOpen(null)}
              className="absolute inset-0 bg-maroon-950/95 backdrop-blur"
              aria-label="Close"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />
            <figure className="relative z-10 flex w-full max-w-5xl flex-col items-center">
              <AnimatePresence mode="popLayout" custom={dir} initial={false}>
                <motion.div
                  key={current.id}
                  layoutId={`photo-${current.id}`}
                  className="relative h-[70vh] w-full overflow-hidden rounded-2xl"
                  custom={dir}
                  variants={{
                    enter: (d: number) => ({ x: d * 80, opacity: 0 }),
                    center: { x: 0, opacity: 1 },
                    exit: (d: number) => ({ x: d * -80, opacity: 0 }),
                  }}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.45, ease }}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.5}
                  onDragEnd={(_, info) => {
                    if (info.offset.x < -80) step(1);
                    else if (info.offset.x > 80) step(-1);
                  }}
                >
                  <Image src={current.src} alt={current.alt} fill sizes="100vw" className="pointer-events-none object-contain" draggable={false} />
                </motion.div>
              </AnimatePresence>
              <motion.figcaption
                key={`cap-${current.id}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 text-center text-sm text-ivory/80"
              >
                <span className="eyebrow mr-2 text-[0.6rem] text-gold">{current.category}</span>
                {current.alt}
                <span className="ml-3 text-ivory/50">
                  {(open ?? 0) + 1} / {items.length}
                </span>
              </motion.figcaption>
            </figure>
            <motion.button
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              type="button"
              onClick={() => setOpen(null)}
              className="absolute right-4 top-4 z-20 rounded-full bg-white/10 p-3 text-ivory transition hover:rotate-90 hover:bg-white/20"
              aria-label="Close photo"
            >
              <X className="h-5 w-5" />
            </motion.button>
            <button type="button" onClick={() => step(-1)} className="absolute left-3 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/10 p-3 text-ivory transition hover:-translate-x-1 hover:bg-white/20" aria-label="Previous photo">
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button type="button" onClick={() => step(1)} className="absolute right-3 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/10 p-3 text-ivory transition hover:translate-x-1 hover:bg-white/20" aria-label="Next photo">
              <ChevronRight className="h-6 w-6" />
            </button>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
