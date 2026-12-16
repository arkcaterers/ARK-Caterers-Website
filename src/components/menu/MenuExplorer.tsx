"use client";

import Image from "next/image";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { Search, Sparkles, X } from "lucide-react";
import { img } from "@/data/images";
import { dishId, menu, menuGroups, type Diet, type MenuCategory } from "@/data/menu";
import { DietMark } from "@/components/ui/Icons";
import { Parallax } from "@/components/motion/Parallax";
import { ease } from "@/components/motion/tokens";
import { AddButton } from "./AddButton";

type DietFilter = "all" | "veg" | "nonveg";

const dietOptions: { v: DietFilter; label: string }[] = [
  { v: "all", label: "All" },
  { v: "veg", label: "Veg" },
  { v: "nonveg", label: "Non-veg" },
];

/** Fixed numbering for categories (01–16), independent of filters. */
const catNumber = Object.fromEntries(menu.map((c, i) => [c.id, String(i + 1).padStart(2, "0")]));

/** Highlights the search term inside a dish name. */
function Highlight({ text, q }: { text: string; q: string }) {
  if (!q) return <>{text}</>;
  const i = text.toLowerCase().indexOf(q);
  if (i < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, i)}
      <mark className="rounded bg-gold/35 px-0.5 text-inherit">{text.slice(i, i + q.length)}</mark>
      {text.slice(i + q.length)}
    </>
  );
}

export function MenuExplorer() {
  const [query, setQuery] = useState("");
  const [diet, setDiet] = useState<DietFilter>("all");
  const [active, setActive] = useState(menu[0].id);
  const q = useDeferredValue(query.trim().toLowerCase());
  const chipsRef = useRef<HTMLElement>(null);

  const filtered = useMemo(() => {
    const matchDiet = (d: Diet) => diet === "all" || (diet === "veg" ? d === "veg" : d !== "veg");
    return menu
      .map((c) => ({
        ...c,
        dishes: c.dishes.filter(
          (d) =>
            matchDiet(d.diet) &&
            (!q || d.name.toLowerCase().includes(q) || d.description.toLowerCase().includes(q) || c.title.toLowerCase().includes(q)),
        ),
      }))
      .filter((c) => c.dishes.length);
  }, [q, diet]);

  const total = filtered.reduce((n, c) => n + c.dishes.length, 0);

  // Scroll-spy: highlight the category currently in the middle of the screen
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id.replace("cat-", ""));
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    document.querySelectorAll("[data-menu-category]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [filtered]);

  // Keep the active chip visible in the horizontal chip bar
  useEffect(() => {
    const bar = chipsRef.current;
    const chip = bar?.querySelector<HTMLElement>(`[data-chip="${active}"]`);
    if (chip && bar) bar.scrollTo({ left: chip.offsetLeft - bar.clientWidth / 2 + chip.clientWidth / 2, behavior: "smooth" });
  }, [active]);

  return (
    <div id="explore" className="scroll-mt-4">
      {/* ---------- Sticky toolbar ---------- */}
      <div className="sticky top-[var(--header-offset)] z-30 border-y transition-[top] duration-500 ease-[cubic-bezier(.22,1,.36,1)] border-gold/30 bg-ivory/90 shadow-[0_12px_30px_-24px_rgba(52,12,20,.5)] backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 py-2.5 sm:px-5 sm:py-3 lg:px-8">
          <div className="flex items-center gap-2 sm:gap-3">
            <label className="relative min-w-0 flex-1">
              <span className="sr-only">Search dishes</span>
              <Search className="pointer-events-none absolute left-3.5 top-1/2 sm:left-4 h-4 w-4 -translate-y-1/2 text-gold-deep" aria-hidden />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={`Search ${menu.reduce((n, c) => n + c.dishes.length, 0)} dishes…`}
                className="w-full rounded-full border border-gold/50 bg-cream py-2.5 pl-10 pr-9 text-base sm:pl-11 sm:pr-10 sm:text-sm text-ember outline-none transition placeholder:text-ember-soft/70 focus:border-maroon focus:shadow-[0_0_0_4px_rgba(74,18,28,.08)] [&::-webkit-search-cancel-button]:hidden"
              />
              <AnimatePresence>
                {query ? (
                  <motion.button
                    type="button"
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    onClick={() => setQuery("")}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-ember-soft hover:bg-maroon/10"
                  >
                    <X className="h-4 w-4" />
                  </motion.button>
                ) : null}
              </AnimatePresence>
            </label>

            <div role="radiogroup" aria-label="Filter by diet" className="flex shrink-0 rounded-full bg-cream p-1 ring-1 ring-gold/40">
              {dietOptions.map(({ v, label }) => (
                <button
                  key={v}
                  type="button"
                  role="radio"
                  aria-checked={diet === v}
                  onClick={() => setDiet(v)}
                  aria-label={label}
                  className={`relative flex h-9 min-w-9 items-center justify-center gap-1.5 rounded-full px-2.5 text-xs font-semibold sm:h-auto sm:px-4 sm:py-2 transition-colors sm:px-4 sm:text-sm ${
                    diet === v ? "text-ivory" : "text-maroon hover:text-burgundy"
                  }`}
                >
                  {diet === v ? (
                    <motion.span layoutId="diet-pill" className="absolute inset-0 rounded-full bg-maroon" transition={{ type: "spring", stiffness: 420, damping: 34 }} />
                  ) : null}
                  {v !== "all" ? <DietMark diet={v} className="relative bg-ivory" /> : null}
                  <span className={`relative ${v === "all" ? "" : "hidden sm:inline"}`}>{label}</span>
                </button>
              ))}
            </div>
          </div>

          <LayoutGroup id="chips">
            <nav ref={chipsRef} aria-label="Menu categories" className="no-scrollbar -mx-4 mt-2.5 flex gap-1.5 overflow-x-auto px-4 pb-0.5 sm:mx-0 sm:mt-3 sm:px-0">
              {filtered.map((c) => {
                const on = active === c.id;
                return (
                  <a
                    key={c.id}
                    href={`#cat-${c.id}`}
                    data-chip={c.id}
                    aria-current={on ? "true" : undefined}
                    className={`relative shrink-0 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                      on ? "text-maroon-950" : "text-maroon/80 hover:text-maroon"
                    }`}
                  >
                    {on ? (
                      <motion.span layoutId="chip-pill" className="absolute inset-0 rounded-full bg-gold" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
                    ) : (
                      <span className="absolute inset-0 rounded-full ring-1 ring-gold/40" />
                    )}
                    <span className="relative">
                      {c.title}
                      <span className="ml-1.5 opacity-60">{c.dishes.length}</span>
                    </span>
                  </a>
                );
              })}
            </nav>
          </LayoutGroup>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-5 lg:px-8">
        <motion.p key={`${total}-${diet}`} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="mt-6 text-sm text-ember-soft sm:mt-8" aria-live="polite">
          {q ? (
            <>
              <strong className="text-maroon">{total}</strong> dish{total === 1 ? "" : "es"} match “{query}”
            </>
          ) : (
            <>
              Showing <strong className="text-maroon">{total}</strong> dishes
            </>
          )}
        </motion.p>

        {/* ---------- Groups & categories ---------- */}
        {menuGroups.map((g, gi) => {
          const cats = filtered.filter((c) => c.group === g.id);
          if (!cats.length) return null;
          return (
            <section key={g.id} id={`group-${g.id}`} aria-label={g.title} className="mt-10 scroll-mt-36 sm:mt-14">
              <GroupBanner index={gi} title={g.title} tagline={g.tagline} image={img[g.image]} />
              {cats.map((c) => (
                <CategoryBlock key={c.id} cat={c} number={catNumber[c.id]} q={q} />
              ))}
            </section>
          );
        })}

        <AnimatePresence>
          {!filtered.length ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="mt-16 rounded-3xl bg-cream p-12 text-center ring-1 ring-gold/30"
            >
              <motion.div animate={{ rotate: [0, -8, 8, 0] }} transition={{ duration: 1.2, repeat: Infinity, repeatDelay: 1 }} className="mx-auto w-16">
                <Image src="/brand/submark-maroon.png" alt="" width={64} height={60} />
              </motion.div>
              <p className="mt-4 font-display text-3xl text-maroon">No dishes match “{query}”.</p>
              <p className="mt-2 text-ember-soft">Can&apos;t find a favourite? Ask us. We cook many dishes on request.</p>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </div>
  );
}

function GroupBanner({ index, title, tagline, image }: { index: number; title: string; tagline: string; image: { src: string; alt: string } }) {
  return (
    <motion.div
      initial={{ clipPath: "inset(0% 0% 100% 0% round 28px)" }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0% round 28px)" }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 1.1, ease }}
      className="relative overflow-hidden rounded-[28px]"
    >
      <Parallax offset={50} className="h-40 sm:h-60">
        <Image src={image.src + "&w=1600"} alt="" fill sizes="(min-width:1280px) 1200px, 100vw" className="object-cover" />
      </Parallax>
      <div className="absolute inset-0 bg-gradient-to-r from-maroon-950/95 via-maroon/75 to-maroon/20" />
      <div className="pattern-arch absolute inset-0 opacity-[0.08]" aria-hidden />
      <div className="absolute inset-0 flex flex-col justify-center px-6 text-ivory sm:px-12">
        <motion.p
          className="eyebrow text-gold"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease, delay: 0.3 }}
        >
          Collection 0{index + 1}
        </motion.p>
        <motion.h2
          className="mt-1.5 text-[2rem] leading-tight sm:mt-2 sm:text-6xl"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease, delay: 0.4 }}
        >
          {title}
        </motion.h2>
        <motion.p
          className="mt-1.5 max-w-[15rem] text-[0.82rem] leading-snug text-ivory/80 sm:mt-2 sm:max-w-md sm:text-base"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.6 }}
        >
          {tagline}
        </motion.p>
      </div>
    </motion.div>
  );
}

function CategoryBlock({ cat, number, q }: { cat: MenuCategory; number: string; q: string }) {
  const photo = img[cat.image];
  return (
    <div id={`cat-${cat.id}`} data-menu-category className="grid scroll-mt-32 gap-4 border-b border-gold/25 py-9 last:border-0 sm:gap-8 sm:py-14 lg:grid-cols-[minmax(0,320px)_1fr] lg:gap-14">
      {/* Arch photo + title (sticky on desktop) */}
      <div className="lg:sticky lg:top-36 lg:self-start">
        <div className="flex items-center gap-4 rounded-[1.4rem] bg-cream p-3 ring-1 ring-gold/25 sm:gap-5 sm:bg-transparent sm:p-0 sm:ring-0 lg:block">
          <motion.div
            className="relative w-[5.5rem] shrink-0 sm:w-36 lg:w-full"
            initial={{ opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            transition={{ duration: 1, ease }}
          >
            <div className="frame-gold group relative aspect-[3/4] overflow-hidden rounded-t-full shadow-[0_30px_60px_-35px_rgba(52,12,20,.8)] lg:aspect-[4/5]">
              <Image src={photo.src + "&w=700"} alt={photo.alt} fill sizes="(min-width:1024px) 320px, 150px" className="object-cover transition duration-[1.2s] group-hover:scale-110" />
            </div>
            <span className="absolute -right-3 -top-1 hidden h-16 w-16 items-center justify-center rounded-full bg-maroon font-display text-2xl text-gold ring-4 ring-ivory lg:flex">
              {number}
            </span>
          </motion.div>
          <motion.div
            className="lg:mt-7"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            transition={{ duration: 0.9, ease, delay: 0.1 }}
          >
            <p className="eyebrow text-[0.6rem] text-gold-deep lg:hidden">No. {number}</p>
            <h3 className="text-[1.65rem] leading-[1.1] text-maroon sm:text-[2.6rem] sm:leading-tight">{cat.title}</h3>
            <p className="mt-1 text-sm italic leading-snug text-ember-soft sm:mt-2 sm:text-base">{cat.intro}</p>
            <p className="mt-2 text-[0.65rem] sm:mt-3 sm:text-xs font-semibold uppercase tracking-[0.2em] text-gold-deep">
              {cat.dishes.length} dish{cat.dishes.length === 1 ? "" : "es"}
            </p>
          </motion.div>
        </div>
      </div>

      {/* Printed-menu style dish list */}
      <ul className="relative">
        <AnimatePresence initial={false} mode="popLayout">
          {cat.dishes.map((d, i) => {
            const id = dishId(cat.id, d);
            return (
              <motion.li
                key={id}
                layout
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -5% 0px" }}
                exit={{ opacity: 0, x: -24, transition: { duration: 0.25 } }}
                transition={{ duration: 0.7, ease, delay: Math.min(i, 6) * 0.05 }}
                className="group relative border-b border-gold/15 py-4 last:border-0 sm:-mx-6 sm:rounded-2xl sm:border-0 sm:px-6 sm:py-5"
              >
                {/* hover wash + gold bar */}
                <span className="absolute inset-0 hidden origin-left scale-x-0 rounded-2xl sm:block bg-gold/[.09] transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-x-100" aria-hidden />
                <span className="absolute left-0 top-5 h-0 w-[3px] rounded-full bg-gold transition-all duration-500 group-hover:h-[calc(100%-2.5rem)]" aria-hidden />
                <div className="relative flex items-start gap-3 sm:items-center">
                  <DietMark diet={d.diet} className="mt-1.5 sm:mt-0" />
                  <h4 className="min-w-0 flex-1 font-display text-[1.3rem] font-semibold leading-[1.15] text-maroon sm:flex-none sm:text-[1.6rem] sm:leading-tight transition-transform duration-500 group-hover:translate-x-1">
                    <Highlight text={d.name} q={q} />
                  </h4>
                  {d.signature ? (
                    <span className="hidden shrink-0 items-center gap-1 rounded-full bg-maroon px-2 py-0.5 text-[0.6rem] font-bold uppercase tracking-wider text-gold sm:inline-flex">
                      <Sparkles className="h-3 w-3" aria-hidden /> Signature
                    </span>
                  ) : null}
                  <span className="mx-1 hidden h-px min-w-6 flex-1 translate-y-2 border-b-2 border-dotted border-gold/50 sm:block" aria-hidden />
                  <span className="ml-auto sm:ml-0">
                    <AddButton id={id} name={d.name} category={cat.title} diet={d.diet} />
                  </span>
                </div>
                <DishDescription text={d.description} />
                {d.note || d.signature ? (
                  <p className="relative mt-2 flex flex-wrap gap-2 pl-7">
                    {d.signature ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-maroon px-2 py-0.5 text-[0.6rem] font-bold uppercase tracking-wider text-gold sm:hidden">
                        <Sparkles className="h-3 w-3" aria-hidden /> Signature
                      </span>
                    ) : null}
                    {d.note ? <span className="rounded-full bg-leaf/10 px-2.5 py-0.5 text-xs font-medium text-leaf">{d.note}</span> : null}
                  </p>
                ) : null}
              </motion.li>
            );
          })}
        </AnimatePresence>
      </ul>
    </div>
  );
}

/** Description that folds to two lines on phones, with a "More" toggle. */
function DishDescription({ text }: { text: string }) {
  const [open, setOpen] = useState(false);
  const long = text.length > 80;
  return (
    <div className="relative mt-1.5 max-w-2xl pl-7">
      <p className={`text-[0.9rem] leading-relaxed text-ember-soft sm:line-clamp-none sm:text-[0.95rem] ${open || !long ? "" : "line-clamp-2"}`}>{text}</p>
      {long ? (
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-gold-deep sm:hidden"
        >
          {open ? "Less" : "More"}
          <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-300 ${open ? "rotate-180" : ""}`} aria-hidden />
        </button>
      ) : null}
    </div>
  );
}
