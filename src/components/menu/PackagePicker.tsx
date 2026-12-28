"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useLayoutEffect, useRef, useState } from "react";
import { ArrowRight, Check, Crown, Plus, SlidersHorizontal } from "lucide-react";
import { meats, type MenuPackage } from "@/data/packages";
import { useMenu } from "./MenuData";
import { useSelection } from "@/lib/selection";
import { announceAdd } from "@/lib/menuEvents";
import { ease, springPop } from "@/components/motion/tokens";

/**
 * Chicken / Mutton switch and that meat's packages, with the recommended one standing out.
 * The packages come in the order set in the app; the meat of the first one opens first.
 */
export function PackagePicker({ onCustomize }: { onCustomize: () => void }) {
  const { packages, terms } = useMenu();
  const offered = [...new Set(packages.map((p) => p.meat))].flatMap((id) => meats.find((m) => m.id === id) ?? []);
  const [picked, setMeat] = useState("");
  const meat = offered.some((m) => m.id === picked) ? picked : offered[0]?.id;
  const rail = useRef<HTMLUListElement>(null);
  const shown = packages.filter((p) => p.meat === meat);
  // three packages fill the row; any other number sits in the centre
  const trio = shown.length === 3;

  // On phones the cards swipe sideways: start on the recommended one, with its neighbours peeking in
  useLayoutEffect(() => {
    const el = rail.current;
    const gold = el?.querySelector<HTMLElement>('[data-recommended]');
    if (el && gold) el.scrollLeft = gold.offsetLeft - (el.clientWidth - gold.clientWidth) / 2;
  }, [meat]);

  return (
    <section aria-labelledby="packages-title" className="pb-10 pt-6 md:pb-16 md:pt-10">
      {/* Customize menu: first thing on the page, above the packages */}
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <div className="flex flex-col gap-4 rounded-[1.5rem] bg-cream p-5 ring-1 ring-gold/40 md:flex-row md:items-center md:justify-between md:gap-8 md:px-8 md:py-6">
          <div>
            <h2 className="text-[1.5rem] leading-tight text-maroon md:text-3xl">Build your own menu</h2>
            <p className="mt-1 max-w-xl text-[0.9rem] leading-relaxed text-ember-soft md:text-base">
              See every dish we serve and pick what you like, or add extras to a package.
            </p>
          </div>
          <button
            type="button"
            onClick={onCustomize}
            className="theme-keep group inline-flex h-12 w-full shrink-0 items-center justify-center gap-2.5 rounded-full bg-maroon px-6 text-sm font-bold text-ivory transition duration-300 hover:bg-burgundy active:scale-95 md:w-auto"
          >
            <SlidersHorizontal className="h-4 w-4 text-gold" aria-hidden />
            Customize menu
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
          </button>
        </div>
      </div>

      <div className="mx-auto mt-10 max-w-7xl px-5 text-center md:mt-14 lg:px-8">
        <h2 id="packages-title" className="text-[2rem] leading-[1.05] text-maroon md:text-5xl">
          Choose your <span className="italic text-burgundy">biriyani package</span>
        </h2>

        <div role="radiogroup" aria-label="Type of package" className="mx-auto mt-6 flex w-full max-w-xs rounded-full bg-cream p-1.5 ring-1 ring-gold/40">
          {offered.map((m) => (
            <button
              key={m.id}
              type="button"
              role="radio"
              aria-checked={meat === m.id}
              onClick={() => setMeat(m.id)}
              className={`relative h-11 flex-1 rounded-full text-sm font-bold transition-colors ${
                meat === m.id ? "theme-keep text-ivory" : "text-maroon hover:text-burgundy"
              }`}
            >
              {meat === m.id ? (
                <motion.span layoutId="meat-pill" className="absolute inset-0 rounded-full bg-maroon" transition={{ type: "spring", stiffness: 420, damping: 34 }} />
              ) : null}
              <span className="relative">{m.label}</span>
            </button>
          ))}
        </div>
      </div>

      <ul
        ref={rail}
        aria-label={`${offered.find((m) => m.id === meat)?.label} packages`}
        className={`no-scrollbar relative mx-auto mt-4 flex max-w-6xl snap-x snap-mandatory items-stretch gap-4 overflow-x-auto px-[10vw] pb-10 pt-8 md:mt-8 lg:gap-6 lg:overflow-visible lg:px-8 lg:pb-6 ${
          trio ? "lg:grid lg:grid-cols-[1fr_1.12fr_1fr]" : "lg:flex-wrap lg:justify-center"
        }`}
      >
        {shown.map((p, i) => (
          <motion.li
            key={p.id}
            data-recommended={p.recommended || undefined}
            className={`w-[78vw] max-w-[360px] shrink-0 snap-center ${trio ? "lg:w-auto lg:max-w-none" : ""} ${p.recommended ? "" : "lg:my-7"}`}
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: p.recommended ? 0 : 0.08 + i * 0.05 }}
          >
            <PackageCard pkg={p} family={shown.map((x) => x.id)} close={i === 0 && p.meat === "chicken"} />
          </motion.li>
        ))}
      </ul>

      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <ul className="mx-auto flex max-w-3xl flex-col gap-1 text-center text-[0.82rem] text-ember-soft md:text-sm">
          {terms.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function PackageCard({ pkg, family, close }: { pkg: MenuPackage; family: string[]; close: boolean }) {
  const selection = useSelection();
  const picked = selection.has(pkg.id);
  const gold = pkg.recommended;
  const photo = (meats.find((m) => m.id === pkg.meat) ?? meats[0]).photo;

  const pick = (el: HTMLElement) => {
    selection.togglePackage({ id: pkg.id, name: pkg.name, category: pkg.meat === "veg" ? "Vegetarian package" : "Biriyani package", diet: pkg.meat === "veg" ? "veg" : "nonveg" }, family);
    announceAdd(el, pkg.name, !picked);
  };

  return (
    <article
      className={`group relative flex h-full flex-col rounded-[1.75rem] transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(.22,1,.36,1)] lg:hover:-translate-y-1.5 ${
        gold
          ? "theme-keep bg-maroon text-ivory shadow-[0_36px_70px_-30px_rgba(0,0,0,.85)] ring-2 ring-gold"
          : "bg-cream text-ember ring-1 ring-gold/35 hover:shadow-[0_24px_50px_-32px_rgba(0,0,0,.6)] hover:ring-gold/70"
      }`}
    >
      {gold ? (
        <p className="absolute left-1/2 top-0 z-10 inline-flex -translate-x-1/2 -translate-y-1/2 items-center gap-1.5 whitespace-nowrap rounded-full bg-gold px-4 py-1.5 text-xs font-bold text-maroon-950 shadow-lg">
          <Crown className="h-3.5 w-3.5" aria-hidden /> We recommend this
        </p>
      ) : null}

      {/* Photo: slow zoom on hover, with the add button sliding up over it */}
      <div className={`relative overflow-hidden rounded-t-[1.65rem] ${gold ? "aspect-[16/10]" : "aspect-[16/9]"}`}>
        <div className="absolute inset-0 transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-110">
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="(min-width:1024px) 420px, 78vw"
            className={`object-cover ${close ? "origin-[36%_28%] scale-[1.9]" : ""}`}
          />
        </div>
        <div className="absolute inset-x-0 bottom-0 hidden translate-y-full bg-gradient-to-t from-black/80 to-transparent p-4 pt-10 transition-transform duration-300 group-hover:translate-y-0 [@media(hover:hover)]:block" aria-hidden>
          <button
            type="button"
            tabIndex={-1}
            onClick={(e) => pick(e.currentTarget)}
            className="w-full rounded-xl bg-white py-3 text-sm font-bold text-maroon-950 shadow-lg transition-transform active:scale-95"
          >
            {picked ? "Remove" : "Add to my menu"}
          </button>
        </div>
      </div>

      <div className={`flex flex-1 flex-col p-5 md:p-6 ${gold ? "lg:pb-8" : ""}`}>
        <h3 className={`text-[1.8rem] lining-nums leading-none ${gold ? "text-gold md:text-4xl" : "text-maroon"}`}>{pkg.name}</h3>
        <p className={`mt-2 text-[0.88rem] leading-relaxed ${gold ? "text-ivory/80" : "text-ember-soft"}`}>{pkg.summary}</p>

        <ul className={`mt-4 flex-1 space-y-2.5 border-t pt-4 text-[0.92rem] ${gold ? "border-gold/30" : "border-gold/25"}`}>
          {pkg.items.map((it) => (
            <li key={it.name} className="flex items-start gap-2.5">
              {it.extra ? (
                <Plus className="mt-0.5 h-4 w-4 shrink-0 rounded-full bg-gold p-0.5 text-maroon-950" strokeWidth={3} aria-hidden />
              ) : (
                <Check className={`mt-0.5 h-4 w-4 shrink-0 ${gold ? "text-gold" : "text-gold-deep"}`} aria-hidden />
              )}
              <span className={it.extra ? "font-bold" : ""}>
                {it.name}
                {it.detail ? <span className={`block text-xs font-normal ${gold ? "text-ivory/65" : "text-ember-soft"}`}>{it.detail}</span> : null}
              </span>
            </li>
          ))}
        </ul>

        <button
          type="button"
          aria-pressed={picked}
          onClick={(e) => pick(e.currentTarget)}
          className={`mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full text-sm font-bold transition duration-300 active:scale-95 ${
            gold
              ? picked
                ? "bg-ivory text-maroon-950"
                : "sheen bg-gold text-maroon-950 hover:bg-gold-light"
              : picked
                ? "theme-keep bg-maroon text-ivory"
                : "text-maroon ring-1 ring-maroon/40 hover:bg-maroon hover:text-ivory"
          }`}
        >
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span key={picked ? "y" : "n"} initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} transition={springPop}>
              {picked ? <Check className="h-4 w-4" aria-hidden /> : <Plus className="h-4 w-4" aria-hidden />}
            </motion.span>
          </AnimatePresence>
          {picked ? `${pkg.name} added` : `Choose ${pkg.name}`}
        </button>
      </div>
    </article>
  );
}
