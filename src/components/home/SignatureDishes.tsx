"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { ButtonLink } from "@/components/ui/Button";
import { DietMark } from "@/components/ui/Icons";
import { SectionHeading } from "@/components/ui/SectionHeading";

const courses = [
  {
    name: "Bread Halwa",
    note: "or Pineapple Kesari",
    text: "Served first, top-left of the leaf: a warm, ghee-rich sweet to begin the feast.",
    src: "/photos/med-halwa.webp",
    diet: "veg" as const,
  },
  {
    name: "Onion Raita",
    note: "from the steel bucket",
    text: "Cool curd with crisp onion, ladled at the table to balance the spice.",
    src: "/photos/med-raita.webp",
    diet: "veg" as const,
  },
  {
    name: "Brinjal Gravy",
    note: "the biriyani partner",
    text: "Tangy, tamarind-rich brinjal gravy, the way Chennai likes it with biriyani.",
    src: "/photos/med-brinjal.webp",
    diet: "veg" as const,
  },
  {
    name: "Chicken 65",
    note: "crisp & fiery",
    text: "Red-chilli fried chicken, crunchy outside and juicy inside. It disappears first.",
    src: "/photos/med-chicken65.webp",
    diet: "nonveg" as const,
  },
];

function Course({ c, i, progress }: { c: (typeof courses)[number]; i: number; progress?: MotionValue<number> }) {
  const fallback = useSpring(0);
  const rotate = useTransform(progress ?? fallback, [0, 1], [-40 + i * 10, 140 + i * 10]);
  return (
    <article className="group relative flex w-[78vw] shrink-0 snap-center flex-col self-stretch rounded-[2rem] lg:min-h-[34rem] lg:self-auto bg-ivory/[0.04] p-6 ring-1 ring-ivory/10 transition-colors duration-500 hover:bg-ivory/[0.07] sm:w-[22rem] lg:w-[24rem] lg:p-8">
      <span className="text-outline absolute right-6 top-4 font-display text-7xl text-gold/40 lg:text-8xl" aria-hidden>
        {i + 1}
      </span>
      <motion.div className="relative mx-auto aspect-square w-[78%]" style={progress ? { rotate } : undefined}>
        <Image src={c.src} alt={`${c.name} on a banana leaf`} fill sizes="(min-width:1024px) 18rem, 60vw" className="object-contain transition-transform duration-700 group-hover:scale-105" />
      </motion.div>
      <p className="mt-6 text-[0.65rem] font-extrabold uppercase tracking-[0.24em] text-gold">Course {i + 1} · {c.note}</p>
      <h3 className="mt-2 flex items-center gap-2.5 text-[2.1rem] leading-tight">
        <span className="rounded-[4px] bg-ivory p-[2px]">
          <DietMark diet={c.diet} />
        </span>
        {c.name}
      </h3>
      <p className="mt-3 leading-relaxed text-ivory/70">{c.text}</p>
    </article>
  );
}

function Finale() {
  return (
    <article className="relative flex w-[88vw] shrink-0 snap-center flex-col justify-between rounded-[2rem] bg-gold p-6 text-maroon-950 sm:w-[30rem] lg:w-[40rem] lg:p-10">
      <div>
        <p className="text-[0.65rem] font-extrabold uppercase tracking-[0.24em]">Course 5 · the centre of the leaf</p>
        <h3 className="mt-3 text-[2.6rem] leading-[0.95] tracking-tight lg:text-6xl">
          Mutton <em className="font-medium">or</em> Chicken Biriyani
        </h3>
      </div>
      <div className="relative -mx-4 my-4 aspect-[3/2] lg:my-2">
        <Image
          src="/photos/leaf-meal.webp"
          alt="Biriyani with a chicken piece, Chicken 65, raita and halwa on a banana leaf"
          fill
          sizes="(min-width:1024px) 36rem, 85vw"
          className="object-contain drop-shadow-[0_30px_30px_rgba(43,10,17,.35)]"
        />
      </div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <p className="max-w-xs text-sm font-semibold leading-relaxed">
          Cooked over firewood and served hot from a wide steel basin, with a piece on every leaf and a sealed water bottle
          beside it.
        </p>
        <ButtonLink href="/menu" variant="maroon">
          See all packages
        </ButtonLink>
      </div>
    </article>
  );
}

export function SignatureDishes() {
  const wrap = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [dist, setDist] = useState(0);

  useEffect(() => {
    const measure = () => {
      if (!track.current) return;
      setDist(Math.max(0, track.current.scrollWidth - window.innerWidth));
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (track.current) ro.observe(track.current);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({ target: wrap, offset: ["start start", "end end"] });
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  const x = useTransform(progress, (v) => -v * dist);
  const bar = useTransform(progress, [0, 1], ["0%", "100%"]);
  const [step, setStep] = useState(1);
  useMotionValueEvent(scrollYProgress, "change", (v) => setStep(Math.min(5, Math.floor(v * 5) + 1)));

  const heading = (
    <SectionHeading
      dark
      align="left"
      index="03"
      eyebrow="On the leaf"
      title="Our biriyani feast, course by course."
      intro="This is how every ARK guest is served: one fresh banana leaf, five courses, in the same order every time."
    />
  );

  return (
    <section className="relative bg-maroon text-ivory">

      {/* Desktop: pinned, scroll moves the track sideways */}
      <div ref={wrap} className="relative hidden lg:block" style={{ height: `calc(100vh + ${dist}px)` }}>
        <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
          <motion.div ref={track} className="flex w-max items-center gap-8 pl-[max(2rem,calc((100vw-1500px)/2+2rem))] pr-16" style={{ x }}>
            <div className="flex w-[30rem] shrink-0 flex-col justify-center pr-8">{heading}</div>
            {courses.map((c, i) => (
              <Course key={c.name} c={c} i={i} progress={progress} />
            ))}
            <Finale />
          </motion.div>
          <div className="mx-auto mt-10 flex w-full max-w-[1500px] items-center gap-6 px-8">
            <span className="w-16 text-sm font-extrabold tabular-nums text-gold">0{step} / 05</span>
            <span className="relative h-px flex-1 bg-ivory/15">
              <motion.span className="absolute inset-y-0 left-0 bg-gold" style={{ width: bar }} />
            </span>
          </div>
        </div>
      </div>

      {/* Phones & tablets: swipe carousel */}
      <div className="relative py-24 lg:hidden">
        <div className="px-5 sm:px-8">{heading}</div>
        <div className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:px-8">
          {courses.map((c, i) => (
            <Course key={c.name} c={c} i={i} />
          ))}
          <Finale />
        </div>
        <p className="mt-4 px-5 text-xs font-bold uppercase tracking-[0.24em] text-ivory/40 sm:px-8">Swipe for the next course →</p>
      </div>
    </section>
  );
}
