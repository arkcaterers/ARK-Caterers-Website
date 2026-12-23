"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { ButtonLink } from "@/components/ui/Button";
import { DietMark } from "@/components/ui/Icons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Rich } from "@/components/ui/Rich";
import { useSite } from "@/components/SiteProvider";
import type { SiteContent } from "@/lib/content";

type CourseData = SiteContent["feast"]["courses"][number];

function Course({ c, i, progress }: { c: CourseData; i: number; progress?: MotionValue<number> }) {
  const fallback = useSpring(0);
  const rotate = useTransform(progress ?? fallback, [0, 1], [-40 + i * 10, 140 + i * 10]);
  return (
    <article className="group relative flex w-[78vw] shrink-0 snap-center flex-col self-stretch rounded-[2rem] lg:min-h-[34rem] lg:self-auto bg-ivory/[0.04] p-6 ring-1 ring-ivory/10 transition-colors duration-500 hover:bg-ivory/[0.07] sm:w-[22rem] lg:w-[24rem] lg:p-8">
      <span className="text-outline absolute right-6 top-4 font-display text-7xl text-gold/40 lg:text-8xl" aria-hidden>
        {i + 1}
      </span>
      <motion.div className="relative mx-auto aspect-square w-[78%]" style={progress ? { rotate } : undefined}>
        <Image src={c.photo.src} alt={c.photo.alt || c.name} fill sizes="(min-width:1024px) 18rem, 60vw" className="object-contain transition-transform duration-700 group-hover:scale-105" />
      </motion.div>
      <p className="mt-6 text-[0.65rem] font-extrabold uppercase tracking-[0.24em] text-gold">Course {i + 1}
        {c.note ? ` · ${c.note}` : ""}
      </p>
      <h3 className="mt-2 flex items-center gap-2.5 text-[2.1rem] leading-tight">
        <span className="inline-flex rounded-[4px] bg-ivory p-[2px]">
          <DietMark diet={c.nonveg ? "nonveg" : "veg"} />
        </span>
        {c.name}
      </h3>
      <p className="mt-3 leading-relaxed text-ivory/70">{c.text}</p>
    </article>
  );
}

function Finale() {
  const { feast } = useSite();
  return (
    <article className="relative flex w-[88vw] shrink-0 snap-center flex-col justify-between rounded-[2rem] bg-gold p-6 text-maroon-950 sm:w-[30rem] lg:w-[40rem] lg:p-10">
      <div>
        <p className="text-[0.65rem] font-extrabold uppercase tracking-[0.24em]">Course {feast.courses.length + 1}
          {feast.lastNote ? ` · ${feast.lastNote}` : ""}
        </p>
        <h3 className="mt-3 text-[2.6rem] leading-[0.95] tracking-tight lg:text-6xl">
          <Rich text={feast.lastTitle} em="font-medium" />
        </h3>
      </div>
      <div className="relative -mx-4 my-4 aspect-[3/2] lg:my-2">
        <Image
          src={feast.lastPhoto.src}
          alt={feast.lastPhoto.alt}
          fill
          sizes="(min-width:1024px) 36rem, 85vw"
          className="object-contain drop-shadow-[0_30px_30px_rgba(43,10,17,.35)]"
        />
      </div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <p className="max-w-xs text-sm font-semibold leading-relaxed">
          {feast.lastText}
        </p>
        <ButtonLink href="/menu" variant="maroon">
          {feast.button}
        </ButtonLink>
      </div>
    </article>
  );
}

export function SignatureDishes({ index = "03" }: { index?: string }) {
  const { feast } = useSite();
  const courses = feast.courses;
  const total = courses.length + 1;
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
  useMotionValueEvent(scrollYProgress, "change", (v) => setStep(Math.min(total, Math.floor(v * total) + 1)));

  const heading = (
    <SectionHeading
      dark
      align="left"
      index={index}
      eyebrow={feast.eyebrow}
      title={feast.title}
      intro={feast.text}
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
              <Course key={i} c={c} i={i} progress={progress} />
            ))}
            <Finale />
          </motion.div>
          <div className="mx-auto mt-10 flex w-full max-w-[1500px] items-center gap-6 px-8">
            <span className="w-16 text-sm font-extrabold tabular-nums text-gold">{String(step).padStart(2, "0")} / {String(total).padStart(2, "0")}</span>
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
            <Course key={i} c={c} i={i} />
          ))}
          <Finale />
        </div>
        <p className="mt-4 px-5 text-xs font-bold uppercase tracking-[0.24em] text-ivory/40 sm:px-8">Swipe for the next course →</p>
      </div>
    </section>
  );
}
