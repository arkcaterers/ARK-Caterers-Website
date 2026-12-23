"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import { ChevronDown, ListFilter, Sparkles } from "lucide-react";
import { menuPhoto } from "@/data/images";
import { sized } from "@/lib/content";
import { dishId, type Diet, type Dish, type MenuCategory } from "@/data/menu";
import { useMenu } from "./MenuData";
import { StickyBar } from "@/components/ui/StickyBar";
import { DietMark } from "@/components/ui/Icons";
import { ease } from "@/components/motion/tokens";
import { smoothScrollTo } from "@/components/motion/SmoothScroll";
import { AddButton } from "./AddButton";
import { CategoryList, DietSwitch, FilterDrawer, MenuSearch, type DietFilter } from "./MenuFilters";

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
  const { categories: menu, groups: menuGroups } = useMenu();
  /** Fixed numbering for categories (01–16), independent of filters. */
  const catNumber = useMemo(() => Object.fromEntries(menu.map((c, i) => [c.id, String(i + 1).padStart(2, "0")])), [menu]);
  const [query, setQuery] = useState("");
  const [diet, setDiet] = useState<DietFilter>("all");
  const [active, setActive] = useState(menu[0].id);
  const q = useDeferredValue(query.trim().toLowerCase());
  const [drawer, setDrawer] = useState(false);
  const sidebar = useRef<HTMLDivElement>(null);
  const closeDrawer = useCallback(() => setDrawer(false), []);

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
  }, [menu, q, diet]);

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

  // Keep the active category visible when the sidebar itself scrolls
  useEffect(() => {
    const box = sidebar.current;
    const link = box?.querySelector<HTMLElement>(`[data-cat-link="${active}"]`);
    if (!box || !link) return;
    const row = link.getBoundingClientRect();
    const view = box.getBoundingClientRect();
    if (row.top >= view.top + 40 && row.bottom <= view.bottom - 40) return; // already in view
    box.scrollTo({ top: row.top - view.top + box.scrollTop - box.clientHeight / 2, behavior: "smooth" });
  }, [active]);

  const jump = (id: string) => {
    setDrawer(false);
    // wait for the drawer to unlock page scrolling
    window.setTimeout(() => {
      const el = document.getElementById(`cat-${id}`);
      if (el) smoothScrollTo(el);
    }, 80);
  };

  const current = menu.find((c) => c.id === active)?.title;

  return (
    <div id="explore" className="scroll-mt-[var(--header-offset)] pt-5 lg:pt-8">
      {/* ---------- Phones & tablets: search + a button for the left drawer ---------- */}
      <StickyBar className="lg:hidden">
        <div className="mx-auto flex max-w-7xl items-center gap-2 px-4 py-3 md:px-6">
          <button
            type="button"
            onClick={() => setDrawer(true)}
            aria-haspopup="dialog"
            aria-expanded={drawer}
            aria-label={`Filter menu. Now showing ${current}`}
            className="theme-keep relative inline-flex h-11 shrink-0 items-center gap-2 rounded-xl bg-maroon px-4 text-sm font-bold text-ivory transition active:scale-95"
          >
            <ListFilter className="h-4 w-4 text-gold" aria-hidden />
            Filter
            {diet !== "all" ? <span className="absolute -right-1 -top-1 h-3 w-3 rounded-full bg-gold ring-2 ring-ivory" aria-hidden /> : null}
          </button>
          <MenuSearch query={query} onQuery={setQuery} />
        </div>
      </StickyBar>
      <FilterDrawer open={drawer} onClose={closeDrawer} cats={filtered} active={active} diet={diet} onDiet={setDiet} onJump={jump} />

      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:grid lg:grid-cols-[264px_minmax(0,1fr)] lg:gap-10 lg:px-8">
        {/* ---------- Desktop: everything in the left column ---------- */}
        <aside
          aria-label="Search and filter the menu"
          className="sticky top-[calc(var(--header-offset)+1rem)] hidden max-h-[calc(100dvh-var(--header-offset)-2rem)] flex-col self-start transition-[top,max-height] duration-500 lg:flex"
        >
          <div className="space-y-3 px-0.5 pb-4 pt-0.5">
            <MenuSearch query={query} onQuery={setQuery} />
            <DietSwitch id="sidebar" diet={diet} onDiet={setDiet} />
          </div>
          <div ref={sidebar} data-lenis-prevent className="min-h-0 flex-1 overflow-y-auto overscroll-contain border-t border-gold/30 pr-1 pt-4 [scrollbar-color:color-mix(in_oklab,var(--color-gold)_55%,transparent)_transparent] [scrollbar-width:thin]">
            <CategoryList cats={filtered} active={active} />
          </div>
        </aside>

        <div className="min-w-0">
        <motion.p key={`${total}-${diet}`} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="mt-5 text-sm text-ember-soft lg:mt-3" aria-live="polite">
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
            <section key={g.id} id={`group-${g.id}`} aria-labelledby={`group-title-${g.id}`} className="scroll-mt-28 pt-10 md:pt-14 lg:pt-8 lg:[&~section]:pt-16">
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
                <Image src="/brand/crest-maroon.svg" alt="" width={64} height={60} />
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
  const photo = menuPhoto(cat.image);
  return (
    <div
      id={`cat-${cat.id}`}
      data-menu-category
      className="grid scroll-mt-28 gap-3 pt-7 md:pt-10 lg:gap-4"
    >
      {/* Photo banner */}
      <motion.div
        className="theme-keep relative overflow-hidden rounded-[1.5rem]"
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, margin: "0px 0px -10% 0px" }}
        transition={{ duration: 0.9, ease }}
      >
        <div className="relative aspect-[16/8] md:aspect-[16/5] lg:aspect-[16/4]">
          <Image src={sized(photo.src, 1400)} alt={photo.alt} fill sizes="(min-width:1024px) 920px, 100vw" className="object-cover lg:object-[50%_68%]" />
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
      <ul className="grid gap-2.5 md:grid-cols-2">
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
