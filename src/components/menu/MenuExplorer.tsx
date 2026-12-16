"use client";

import Image from "next/image";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import { ChevronDown, Search, Sparkles, X } from "lucide-react";
import { img } from "@/data/images";
import { dishCount, dishId, menu, menuGroups, type Diet, type Dish, type MenuCategory } from "@/data/menu";
import { DietMark } from "@/components/ui/Icons";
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
    <div id="explore" className="scroll-mt-[var(--header-offset)]">
      {/* ---------- Sticky toolbar ---------- */}
      <div className="sticky top-[var(--header-offset)] z-30 border-b border-gold/25 bg-ivory/92 shadow-[0_14px_30px_-26px_rgba(52,12,20,.6)] backdrop-blur-md transition-[top] duration-500 ease-[cubic-bezier(.22,1,.36,1)]">
        <div className="mx-auto max-w-7xl px-4 pt-3 md:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <label className="relative min-w-0 flex-1">
              <span className="sr-only">Search dishes</span>
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gold-deep" aria-hidden />
              <input
                id="menu-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={`Search ${dishCount} dishes…`}
                className="h-11 w-full rounded-xl bg-cream pl-10 pr-9 text-base text-ember outline-none ring-1 ring-gold/40 transition placeholder:text-ember-soft/70 focus:ring-2 focus:ring-maroon md:text-sm [&::-webkit-search-cancel-button]:hidden"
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
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-ember-soft hover:bg-maroon/10"
                  >
                    <X className="h-4 w-4" />
                  </motion.button>
                ) : null}
              </AnimatePresence>
            </label>

            <div role="radiogroup" aria-label="Filter by diet" className="flex h-11 shrink-0 items-center rounded-xl bg-cream p-1 ring-1 ring-gold/40">
              {dietOptions.map(({ v, label }) => (
                <button
                  key={v}
                  type="button"
                  role="radio"
                  aria-checked={diet === v}
                  aria-label={label}
                  onClick={() => setDiet(v)}
                  className={`relative flex h-full min-w-9 items-center justify-center gap-1.5 rounded-lg px-2.5 text-xs font-semibold transition-colors md:px-3.5 md:text-sm ${
                    diet === v ? "text-ivory" : "text-maroon hover:text-burgundy"
                  }`}
                >
                  {diet === v ? (
                    <motion.span layoutId="diet-pill" className="absolute inset-0 rounded-lg bg-maroon" transition={{ type: "spring", stiffness: 420, damping: 34 }} />
                  ) : null}
                  {v !== "all" ? <DietMark diet={v} className="relative bg-ivory" /> : null}
                  <span className={`relative ${v === "all" ? "" : "hidden md:inline"}`}>{label}</span>
                </button>
              ))}
            </div>
          </div>

          <LayoutGroup id="chips">
            <nav ref={chipsRef} aria-label="Menu categories" className="no-scrollbar -mx-4 flex gap-1.5 overflow-x-auto px-4 py-2.5 md:mx-0 md:px-0">
              {filtered.map((c) => {
                const on = active === c.id;
                return (
                  <a
                    key={c.id}
                    href={`#cat-${c.id}`}
                    data-chip={c.id}
                    aria-current={on ? "true" : undefined}
                    className={`relative shrink-0 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                      on ? "text-ivory" : "text-maroon/80 hover:text-maroon"
                    }`}
                  >
                    {on ? (
                      <motion.span layoutId="chip-pill" className="absolute inset-0 rounded-full bg-maroon" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
                    ) : (
                      <span className="absolute inset-0 rounded-full ring-1 ring-gold/40" />
                    )}
                    <span className="relative">
                      {c.title}
                      <span className={`ml-1.5 ${on ? "text-gold" : "opacity-60"}`}>{c.dishes.length}</span>
                    </span>
                  </a>
                );
              })}
            </nav>
          </LayoutGroup>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <motion.p key={`${total}-${diet}`} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="mt-5 text-sm text-ember-soft" aria-live="polite">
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
          const count = cats.reduce((n, c) => n + c.dishes.length, 0);
          return (
            <section key={g.id} id={`group-${g.id}`} aria-labelledby={`group-title-${g.id}`} className="scroll-mt-40 pt-10 md:pt-16">
              <GroupHeader index={gi} id={g.id} title={g.title} tagline={g.tagline} count={count} />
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
              className="mt-10 rounded-3xl bg-cream p-8 text-center ring-1 ring-gold/30 md:p-12"
            >
              <motion.div animate={{ rotate: [0, -8, 8, 0] }} transition={{ duration: 1.2, repeat: Infinity, repeatDelay: 1 }} className="mx-auto w-14">
                <Image src="/brand/submark-maroon.png" alt="" width={64} height={60} />
              </motion.div>
              <p className="mt-4 font-display text-2xl text-maroon md:text-3xl">No dishes match “{query}”.</p>
              <p className="mt-2 text-sm text-ember-soft">Can&apos;t find a favourite? Ask us. We cook many dishes on request.</p>
              <button type="button" onClick={() => { setQuery(""); setDiet("all"); }} className="mt-5 rounded-full bg-maroon px-5 py-2.5 text-sm font-semibold text-ivory">
                Show all dishes
              </button>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </div>
  );
}

function GroupHeader({ index, id, title, tagline, count }: { index: number; id: string; title: string; tagline: string; count: number }) {
  return (
    <motion.header
      className="flex items-end gap-4 border-b-2 border-maroon pb-4"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.8, ease }}
    >
      <span className="font-display text-[3.4rem] leading-[0.8] text-gold md:text-7xl" aria-hidden>
        0{index + 1}
      </span>
      <div className="min-w-0">
        <p className="eyebrow text-[0.58rem] text-gold-deep">Collection · {count} dishes</p>
        <h2 id={`group-title-${id}`} className="mt-1 text-[1.9rem] leading-[1.05] text-maroon md:text-5xl">
          {title}
        </h2>
        <p className="mt-1 text-[0.82rem] leading-snug text-ember-soft md:text-base">{tagline}</p>
      </div>
    </motion.header>
  );
}

function CategoryBlock({ cat, number, q }: { cat: MenuCategory; number: string; q: string }) {
  const photo = img[cat.image];
  return (
    <div
      id={`cat-${cat.id}`}
      data-menu-category
      className="grid scroll-mt-40 gap-3 pt-7 md:pt-10 lg:grid-cols-[minmax(0,340px)_1fr] lg:gap-8"
    >
      {/* Photo banner (sticky on desktop) */}
      <motion.div
        className="relative overflow-hidden rounded-[1.5rem] lg:sticky lg:top-44 lg:self-start"
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, margin: "0px 0px -10% 0px" }}
        transition={{ duration: 0.9, ease }}
      >
        <div className="relative aspect-[16/8] md:aspect-[16/7] lg:aspect-[4/5]">
          <Image src={photo.src + "&w=900"} alt={photo.alt} fill sizes="(min-width:1024px) 340px, 100vw" className="object-cover" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-maroon-950/95 via-maroon-950/40 to-transparent" />
        <span className="absolute right-3 top-3 rounded-full bg-ivory/90 px-2.5 py-1 text-[0.65rem] font-semibold text-maroon backdrop-blur">
          {cat.dishes.length} dish{cat.dishes.length === 1 ? "" : "es"}
        </span>
        <div className="absolute inset-x-0 bottom-0 p-4 text-ivory md:p-6">
          <p className="eyebrow text-[0.55rem] text-gold">No. {number}</p>
          <h3 className="mt-1 text-[1.75rem] leading-[1.05] md:text-4xl">{cat.title}</h3>
          <p className="mt-1 text-[0.82rem] italic leading-snug text-ivory/80 md:text-base">{cat.intro}</p>
        </div>
      </motion.div>

      {/* Dish cards */}
      <ul className="grid gap-2.5 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 lg:self-start">
        <AnimatePresence initial={false} mode="popLayout">
          {cat.dishes.map((d, i) => (
            <DishCard key={dishId(cat.id, d)} dish={d} cat={cat} q={q} index={i} />
          ))}
        </AnimatePresence>
      </ul>
    </div>
  );
}

function DishCard({ dish, cat, q, index }: { dish: Dish; cat: MenuCategory; q: string; index: number }) {
  const id = dishId(cat.id, dish);
  const [open, setOpen] = useState(false);
  const long = dish.description.length > 80;
  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -5% 0px" }}
      exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.2 } }}
      transition={{ duration: 0.6, ease, delay: Math.min(index, 5) * 0.04 }}
      className="group relative flex gap-3 rounded-2xl bg-cream p-4 ring-1 ring-gold/20 transition-shadow duration-500 hover:shadow-[0_18px_40px_-28px_rgba(52,12,20,.6)] hover:ring-gold/50"
    >
      <div className="min-w-0 flex-1">
        <div className="flex items-start gap-2">
          <DietMark diet={dish.diet} className="mt-[0.3rem] shrink-0" />
          <h4 className="font-display text-[1.25rem] font-semibold leading-[1.15] text-maroon md:text-[1.4rem]">
            <Highlight text={dish.name} q={q} />
          </h4>
        </div>
        <p className={`mt-1.5 text-[0.86rem] leading-relaxed text-ember-soft md:line-clamp-none md:text-[0.92rem] ${open || !long ? "" : "line-clamp-2"}`}>
          {dish.description}
        </p>
        {long || dish.note || dish.signature ? (
          <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
            {dish.signature ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-maroon px-2 py-0.5 text-[0.58rem] font-bold uppercase tracking-wider text-gold">
                <Sparkles className="h-3 w-3" aria-hidden /> Signature
              </span>
            ) : null}
            {dish.note ? <span className="rounded-full bg-leaf/10 px-2 py-0.5 text-[0.7rem] font-medium text-leaf">{dish.note}</span> : null}
            {long ? (
              <button
                type="button"
                onClick={() => setOpen((o) => !o)}
                aria-expanded={open}
                className="ml-auto inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5 text-xs font-semibold text-gold-deep md:hidden"
              >
                {open ? "Less" : "More"}
                <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-300 ${open ? "rotate-180" : ""}`} aria-hidden />
              </button>
            ) : null}
          </div>
        ) : null}
      </div>
      <div className="shrink-0">
        <AddButton id={id} name={dish.name} category={cat.title} diet={dish.diet} size="icon" />
      </div>
    </motion.li>
  );
}
