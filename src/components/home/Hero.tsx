"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { motion, useMotionTemplate, useMotionValue, useScroll, useSpring, useTransform } from "motion/react";
import { ArrowDown, ArrowRight, Phone } from "lucide-react";
import { site } from "@/lib/site";
import { KineticText } from "@/components/motion/KineticText";
import { RotatingWord } from "@/components/motion/RotatingWord";
import { Magnetic } from "@/components/motion/Magnetic";
import { ease } from "@/components/motion/tokens";

const occasions = ["celebration.", "wedding.", "reception.", "function.", "birthday.", "feast."];

/** On the first visit the logo intro covers the page for ~2s; start the hero after it. */
function introDelay() {
  if (typeof document === "undefined") return 0.2;
  const playing = !document.documentElement.classList.contains("intro-seen") && performance.now() < 2400;
  return playing ? 1.7 : 0.15;
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const [d] = useState(introDelay);

  // Scroll: the two headline lines drift apart, details lift away
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.4 });
  const line1X = useTransform(p, [0, 1], ["0%", "-14%"]);
  const line2X = useTransform(p, [0, 1], ["0%", "12%"]);
  const headScale = useTransform(p, [0, 1], [1, 0.92]);
  const detailsY = useTransform(p, [0, 1], [0, -90]);
  const detailsO = useTransform(p, [0, 0.55], [1, 0]);

  // Pointer: a soft gold light follows the cursor / finger across the ivory
  const mx = useMotionValue(70);
  const my = useMotionValue(30);
  const sx = useSpring(mx, { stiffness: 60, damping: 20 });
  const sy = useSpring(my, { stiffness: 60, damping: 20 });
  const light = useMotionTemplate`radial-gradient(38rem 38rem at ${sx}% ${sy}%, rgba(220,192,140,.42), transparent 62%)`;

  const fade = (delay: number) => ({
    initial: { opacity: 0, y: 22 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, ease, delay: d + delay },
  });

  return (
    <section
      ref={ref}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set(((e.clientX - r.left) / r.width) * 100);
        my.set(((e.clientY - r.top) / r.height) * 100);
      }}
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ivory text-maroon"
    >
      {/* ---------- Background: ivory paper, cursor light, editorial column rules ---------- */}
      <motion.div className="absolute inset-0 -z-20 dark:opacity-45" style={{ background: light }} aria-hidden />
      <div className="grain absolute inset-0 -z-10 opacity-60" aria-hidden />
      <div className="pointer-events-none absolute inset-0 -z-10 mx-auto grid max-w-[1500px] grid-cols-2 px-5 sm:px-8 lg:grid-cols-4" aria-hidden>
        {[0, 1, 2, 3].map((i) => (
          <motion.span
            key={i}
            className={`h-full origin-top border-l border-maroon/[0.07] ${i > 1 ? "hidden lg:block" : ""} ${i === 3 ? "border-r" : ""}`}
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 1.6, ease, delay: d + i * 0.12 }}
          />
        ))}
      </div>

      <div className="mx-auto flex w-full max-w-[1500px] flex-1 flex-col px-5 pb-28 pt-28 sm:px-8 lg:pb-10 lg:pt-36">
        {/* Meta row */}
        <motion.div {...fade(0.1)} className="grid grid-cols-2 gap-4 text-[0.7rem] font-extrabold uppercase tracking-[0.24em] text-maroon/70 lg:grid-cols-4">
          <p className="flex items-center gap-2.5">
            <span className="relative flex h-2 w-2">
              <span className="absolute inset-0 animate-ping rounded-full bg-gold" aria-hidden />
              <span className="relative h-2 w-2 rounded-full bg-gold" aria-hidden />
            </span>
            {site.city} · {site.region}
          </p>
          <p className="hidden lg:block">Banana-leaf catering</p>
          <p className="hidden lg:block">Weddings · Functions · Offices</p>
          <p className="text-right">{site.seal}</p>
        </motion.div>

        {/* Headline */}
        <motion.h1
          style={{ scale: headScale }}
          className="mt-10 origin-left font-display text-[clamp(3.1rem,15vw,6rem)] leading-[0.92] tracking-[-0.045em] sm:text-[clamp(5rem,11vw,9rem)] lg:text-[clamp(5rem,10.6vw,10.5rem)] lg:mt-auto"
        >
          <span className="sr-only">Royal taste, every celebration.</span>
          <motion.span aria-hidden className="block" style={{ x: line1X }}>
            <KineticText text="Royal taste," delay={d + 0.15} />
          </motion.span>
          <motion.span aria-hidden className="flex flex-wrap items-baseline gap-x-[0.22em] sm:pl-[8%] lg:flex-nowrap" style={{ x: line2X }}>
            <span className="inline-block overflow-hidden pb-[0.06em] align-bottom">
              <motion.span
                className="inline-block"
                initial={{ y: "105%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 1.1, ease, delay: d + 0.55 }}
              >
                every
              </motion.span>
            </span>
            <motion.span
              className="block w-full sm:inline-block sm:w-auto"
              initial={{ opacity: 0, y: "40%", filter: "blur(10px)" }}
              animate={{ opacity: 1, y: "0%", filter: "blur(0px)" }}
              transition={{ duration: 1.1, ease, delay: d + 0.75 }}
            >
              <RotatingWord
                words={occasions}
                startDelay={d + 2.2}
                className="font-medium italic text-gold"
              />
            </motion.span>
          </motion.span>
        </motion.h1>

        {/* Details row */}
        <motion.div
          style={{ y: detailsY, opacity: detailsO }}
          className="mt-10 grid gap-8 border-t border-maroon/15 pt-8 lg:mt-12 lg:grid-cols-4 lg:gap-0"
        >
          <motion.p {...fade(0.9)} className="max-w-md text-base leading-relaxed text-ember-soft sm:text-lg lg:col-span-2 lg:pr-12">
            Firewood biriyani cooked our own style, non-veg feasts on the banana leaf and gloved, hair-netted service
            for weddings, parties and events across Chennai.{" "}
            <span className="font-display text-lg italic text-maroon sm:text-xl">{site.tagline}.</span>
          </motion.p>

          <motion.div {...fade(1.05)} className="flex flex-wrap items-center gap-x-6 gap-y-4 lg:px-6">
            <Magnetic strength={0.3}>
              <Link
                href="/contact"
                className="sheen group inline-flex items-center gap-3 whitespace-nowrap rounded-full bg-maroon py-2 pl-6 pr-2 font-bold text-ivory shadow-[0_22px_40px_-18px_rgba(74,18,29,.95)] transition hover:bg-burgundy"
              >
                Plan your feast
                <span className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-full bg-gold text-maroon-950">
                  <ArrowRight className="h-5 w-5 transition-transform duration-500 group-hover:translate-x-[150%]" aria-hidden />
                  <ArrowRight className="absolute h-5 w-5 -translate-x-[150%] transition-transform duration-500 group-hover:translate-x-0" aria-hidden />
                </span>
              </Link>
            </Magnetic>
            <a href={site.phoneHref} className="link-draw inline-flex items-center gap-2 font-bold text-maroon">
              <Phone className="h-4 w-4 text-gold-deep" aria-hidden />
              {site.phone}
            </a>
          </motion.div>

          <motion.div {...fade(1.2)} className="hidden items-end justify-end lg:flex lg:pl-6">
            <a
              href="#story"
              aria-label="Scroll to our story"
              className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-full border border-maroon/20 text-maroon transition hover:border-maroon hover:bg-maroon hover:text-ivory lg:flex"
            >
              <motion.span animate={{ y: [0, 5, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}>
                <ArrowDown className="h-5 w-5" aria-hidden />
              </motion.span>
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
