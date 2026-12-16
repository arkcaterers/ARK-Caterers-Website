"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "motion/react";
import { useRef } from "react";
import { ArrowDown, ChevronRight } from "lucide-react";
import { img } from "@/data/images";
import { dishCount, menu, menuGroups } from "@/data/menu";
import { SplitWords } from "@/components/motion/SplitWords";
import { CountUp } from "@/components/motion/CountUp";
import { Magnetic } from "@/components/motion/Magnetic";
import { ease } from "@/components/motion/tokens";

const fan = [
  { image: img.biryaniDark, rotate: -12, x: -62, y: 30, z: 1 },
  { image: img.tamilThali, rotate: 0, x: 0, y: -10, z: 3 },
  { image: img.gulabJamun, rotate: 12, x: 62, y: 34, z: 2 },
];

export function MenuHero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const fanY = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-1, 1], [6, -6]), { stiffness: 90, damping: 16 });
  const ry = useSpring(useTransform(mx, [-1, 1], [-8, 8]), { stiffness: 90, damping: 16 });

  return (
    <section
      ref={ref}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        mx.set((e.clientX / window.innerWidth) * 2 - 1);
        my.set((e.clientY / window.innerHeight) * 2 - 1);
      }}
      className="relative isolate overflow-hidden bg-maroon pb-20 pt-28 text-ivory sm:pb-28 sm:pt-36 lg:pt-44"
    >
      <div className="pattern-arch absolute inset-0 -z-10 opacity-[0.07]" aria-hidden />
      <div className="absolute -right-40 top-10 -z-10 h-[620px] w-[620px] rounded-full bg-burgundy/60 blur-3xl" aria-hidden />

      <div className="mx-auto grid max-w-7xl items-center gap-4 px-5 sm:gap-10 lg:grid-cols-[1.05fr_1fr] lg:px-8">
        <motion.div style={{ y: textY }}>
          <motion.nav
            aria-label="Breadcrumb"
            className="mb-4 flex items-center sm:mb-6 gap-1.5 text-xs text-ivory/70"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
          >
            <Link href="/" className="hover:text-gold">Home</Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden />
            <span aria-current="page" className="text-gold">Menu</span>
          </motion.nav>
          <motion.p className="eyebrow text-gold" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease, delay: 0.15 }}>
            Weddings · Birthdays · Corporate · All occasions
          </motion.p>
          <h1 className="mt-4 text-[3.4rem] leading-[0.95] sm:mt-5 sm:text-7xl lg:text-[6.2rem]">
            <SplitWords text="The ARK" delay={0.25} className="block" />
            <SplitWords text="Menu" delay={0.45} className="block italic text-gold" />
          </h1>
          <motion.p
            className="mt-5 max-w-lg text-[0.95rem] leading-relaxed text-ivory/80 sm:mt-7 sm:text-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 0.7 }}
          >
            Recipes from Tamil kitchens: Chettinad masalas, banana-leaf virundhu, slow-cooked biryani and sweets for
            every celebration. Tap <strong className="text-gold">Add</strong> on any dish to build your own menu.
          </motion.p>

          <motion.dl
            className="mt-7 grid max-w-md grid-cols-3 gap-3 border-t border-gold/25 pt-5 sm:mt-10 sm:gap-6 sm:pt-7"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 0.85 }}
          >
            {[
              [`${dishCount}`, "Dishes"],
              [`${menu.length}`, "Categories"],
              [`${menuGroups.length}`, "Collections"],
            ].map(([v, l]) => (
              <div key={l}>
                <dt className="sr-only">{l}</dt>
                <dd className="font-display text-4xl text-gold sm:text-5xl"><CountUp value={v} /></dd>
                <dd className="eyebrow mt-1 text-[0.58rem] text-ivory/70">{l}</dd>
              </div>
            ))}
          </motion.dl>

          <motion.div className="mt-7 grid grid-cols-2 gap-3 sm:mt-10 sm:flex sm:flex-wrap sm:gap-4" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease, delay: 1 }}>
            <Magnetic>
              <a href="#explore" className="sheen group flex w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-gold px-3 py-3.5 text-[0.85rem] sm:gap-2 sm:inline-flex sm:w-auto sm:px-7 sm:py-4 sm:text-base font-semibold text-maroon-950 transition hover:bg-gold-light">
                Build your menu
                <ArrowDown className="h-4 w-4 transition group-hover:translate-y-0.5" aria-hidden />
              </a>
            </Magnetic>
            <Magnetic>
              <Link href="/contact" className="flex w-full items-center justify-center rounded-full border border-gold/70 px-4 py-3.5 text-sm sm:inline-flex sm:w-auto sm:px-7 sm:py-4 sm:text-base font-semibold transition hover:bg-gold hover:text-maroon-950">
                Get a quote
              </Link>
            </Magnetic>
          </motion.div>
        </motion.div>

        {/* Fanned dish cards */}
        <motion.div className="relative mx-auto h-[230px] w-full max-w-[520px] sm:h-[440px]" style={{ y: fanY, rotateX: rx, rotateY: ry, transformPerspective: 1200 }}>
          {fan.map((f, i) => (
            <motion.div
              key={i}
              className="absolute left-1/2 top-1/2 w-[40%] sm:w-[46%] lg:w-[48%]"
              style={{ zIndex: f.z }}
              initial={{ x: "-50%", y: "-40%", rotate: 0, opacity: 0, scale: 0.85 }}
              animate={{ x: `${-50 + f.x}%`, y: `calc(-50% + ${f.y}px)`, rotate: f.rotate, opacity: 1, scale: 1 }}
              transition={{ type: "spring", stiffness: 90, damping: 15, delay: 0.5 + i * 0.12 }}
              whileHover={{ scale: 1.06, rotate: 0, zIndex: 5, transition: { type: "spring", stiffness: 260, damping: 20 } }}
            >
              <div className="relative aspect-[3/4] overflow-hidden rounded-t-full border-[5px] border-ivory shadow-[0_30px_60px_-20px_rgba(0,0,0,.6)]">
                <Image src={f.image.src + "&w=700"} alt={f.image.alt} fill priority sizes="(min-width:1024px) 22vw, 45vw" className="object-cover" />
              </div>
            </motion.div>
          ))}
          <motion.div
            className="absolute -bottom-4 right-0 z-10 flex h-24 w-24 sm:-bottom-2 sm:right-6 sm:h-28 sm:w-28 items-center justify-center rounded-full bg-gold text-center text-maroon-950 shadow-xl"
            initial={{ scale: 0, rotate: -120 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 200, damping: 14, delay: 1.1 }}
          >
            <svg viewBox="0 0 100 100" className="animate-spin-slow absolute inset-0" aria-hidden>
              <defs>
                <path id="badge" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
              </defs>
              <text fontSize="9" letterSpacing="3" fill="#340C14" style={{ fontFamily: "var(--font-cinzel)" }}>
                <textPath href="#badge">NO FIXED PACKAGES ✦ MADE FOR YOU ✦</textPath>
              </text>
            </svg>
            <span className="font-display text-2xl font-semibold leading-none sm:text-3xl">{dishCount}+</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
