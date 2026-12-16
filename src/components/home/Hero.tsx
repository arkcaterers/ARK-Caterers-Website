"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "motion/react";
import { ArrowRight, ChevronDown, Leaf, Star, UtensilsCrossed } from "lucide-react";
import { img } from "@/data/images";
import { site } from "@/lib/site";
import { SplitWords } from "@/components/motion/SplitWords";
import { Magnetic } from "@/components/motion/Magnetic";
import { ease } from "@/components/motion/tokens";

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, ease, delay },
});

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  // Scroll: background drifts down & zooms, content lifts away and fades
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.05, 1.18]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  // Pointer: emblem follows the cursor slightly (depth)
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const ex = useSpring(useTransform(mx, [-1, 1], [-18, 18]), { stiffness: 80, damping: 18 });
  const ey = useSpring(useTransform(my, [-1, 1], [-14, 14]), { stiffness: 80, damping: 18 });
  const ringX = useSpring(useTransform(mx, [-1, 1], [10, -10]), { stiffness: 60, damping: 18 });
  const ringY = useSpring(useTransform(my, [-1, 1], [8, -8]), { stiffness: 60, damping: 18 });

  return (
    <section
      ref={ref}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        mx.set((e.clientX / window.innerWidth) * 2 - 1);
        my.set((e.clientY / window.innerHeight) * 2 - 1);
      }}
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-maroon text-ivory"
    >
      <motion.div className="absolute inset-0 -z-20" style={{ y: bgY, scale: bgScale }}>
        <Image src={img.bananaLeaf.src + "&w=2400"} alt={img.bananaLeaf.alt} fill priority sizes="100vw" className="object-cover" />
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,rgba(52,12,20,.96)_0%,rgba(74,18,28,.88)_45%,rgba(74,18,28,.35)_100%)]" aria-hidden />
      <div className="pattern-arch absolute inset-y-0 left-0 -z-10 w-1/2 opacity-[0.07]" aria-hidden />

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="mx-auto grid w-full max-w-7xl items-center gap-12 px-5 pb-28 pt-36 lg:grid-cols-[1.25fr_1fr] lg:px-8 lg:pt-32"
      >
        <div>
          <motion.p {...fadeUp(0.2)} className="eyebrow flex items-center gap-3 text-gold">
            <motion.span
              className="h-px w-10 origin-left bg-gold"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.9, ease, delay: 0.3 }}
              aria-hidden
            />
            {site.city} · {site.region}
          </motion.p>
          <h1 className="mt-6 text-[3.3rem] leading-[0.98] sm:text-7xl lg:text-[5.6rem]">
            <SplitWords text="Tradition served" delay={0.35} className="block" />
            <SplitWords text="with heart." delay={0.6} className="block italic text-gold" />
          </h1>
          <motion.p {...fadeUp(0.9)} className="mt-7 max-w-xl text-lg leading-relaxed text-ivory/85 sm:text-xl">
            Banana-leaf feasts, Chettinad specialities and slow-cooked biryani for weddings, family functions and
            corporate events. <span className="text-ivory">{site.tagline}.</span>
          </motion.p>
          <motion.div {...fadeUp(1.05)} className="mt-10 flex flex-wrap gap-4">
            <Magnetic>
              <Link
                href="/contact"
                className="sheen group inline-flex items-center gap-2 rounded-full bg-gold px-7 py-4 font-semibold text-maroon-950 shadow-[0_18px_40px_-14px_rgba(184,147,82,.9)] transition hover:bg-gold-light"
              >
                Get a Free Quote
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden />
              </Link>
            </Magnetic>
            <Magnetic>
              <Link
                href="/menu"
                className="inline-flex items-center gap-2 rounded-full border border-gold/70 px-7 py-4 font-semibold text-ivory transition hover:bg-gold hover:text-maroon-950"
              >
                Explore the Menu
              </Link>
            </Magnetic>
          </motion.div>

          <motion.ul
            initial="hidden"
            animate="show"
            transition={{ staggerChildren: 0.08, delayChildren: 1.2 }}
            className="mt-14 grid max-w-xl grid-cols-3 gap-4 border-t border-gold/25 pt-8"
          >
            {[
              { Icon: Leaf, label: "Pure-veg & non-veg menus" },
              { Icon: UtensilsCrossed, label: "Banana-leaf & buffet service" },
              { Icon: Star, label: "Cooked fresh on the day" },
            ].map(({ Icon, label }) => (
              <motion.li
                key={label}
                variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } } }}
                className="flex flex-col gap-2 text-sm text-ivory/80"
              >
                <Icon className="h-5 w-5 text-gold" aria-hidden />
                {label}
              </motion.li>
            ))}
          </motion.ul>
        </div>

        {/* Emblem with orbiting text ring */}
        <motion.div
          className="relative hidden justify-center lg:flex"
          initial={{ opacity: 0, scale: 0.9, rotate: -6 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1.2, ease, delay: 0.5 }}
        >
          <div className="relative aspect-square w-full max-w-[460px]">
            <motion.div className="absolute inset-0" style={{ x: ringX, y: ringY }}>
              <svg viewBox="0 0 200 200" className="animate-spin-slow h-full w-full" aria-hidden>
                <defs>
                  <path id="ring" d="M100,100 m-88,0 a88,88 0 1,1 176,0 a88,88 0 1,1 -176,0" />
                </defs>
                <circle cx="100" cy="100" r="96" fill="none" stroke="rgba(184,147,82,.35)" strokeWidth=".5" />
                <text fill="#B89352" fontSize="7.2" letterSpacing="4.4" style={{ fontFamily: "var(--font-cinzel)" }}>
                  <textPath href="#ring">A ROYAL KITCHEN ✦ YOU CELEBRATE, WE TAKE CARE ✦ CHENNAI ✦</textPath>
                </text>
              </svg>
            </motion.div>
            <div className="absolute inset-[13%] rounded-full border border-gold/25 bg-maroon-950/55 backdrop-blur-sm" aria-hidden />
            <motion.div className="absolute inset-0 flex items-center justify-center" style={{ x: ex, y: ey }}>
              <div className="animate-float-soft w-[56%]">
                <Image
                  src="/brand/submark-gold.png"
                  alt="ARK Caterers emblem: A Royal Kitchen"
                  width={360}
                  height={336}
                  priority
                  className="h-auto w-full drop-shadow-[0_14px_30px_rgba(0,0,0,.5)]"
                />
              </div>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>

      <motion.a
        href="#story"
        aria-label="Scroll to our story"
        className="absolute bottom-24 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-gold lg:bottom-8 lg:flex"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.8 }}
      >
        <span className="eyebrow text-[0.55rem]">Scroll</span>
        <motion.span animate={{ y: [0, 8, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}>
          <ChevronDown className="h-5 w-5" />
        </motion.span>
      </motion.a>
    </section>
  );
}
