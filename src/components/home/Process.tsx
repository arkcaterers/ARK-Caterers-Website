"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useSite } from "@/components/SiteProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProcessArt } from "./ProcessArt";

/** accent colour for each card's illustration (maroon on the gold card) */
const accents = ["var(--color-gold)", "var(--color-gold)", "#4a121d", "var(--color-gold)"];

const tones = [
  "bg-ivory text-maroon",
  "bg-sand text-maroon",
  "bg-gold text-maroon-950",
  "bg-maroon text-ivory",
];

function StepCard({ i, total, progress }: { i: number; total: number; progress: MotionValue<number> }) {
  const step = useSite().process.steps[i];
  // as later cards arrive, earlier ones shrink back and dim slightly
  const start = i / total;
  const scale = useTransform(progress, [start, 1], [1, 1 - (total - i) * 0.045]);
  const brightness = useTransform(progress, [start, 1], [1, 1 - (total - 1 - i) * 0.08]);
  const filter = useTransform(brightness, (b) => `brightness(${b})`);

  return (
    <div className="sticky h-[62vh] min-h-[22rem] lg:h-[66vh]" style={{ top: `calc(6.5rem + ${i * 1.6}rem)` }}>
      <motion.article
        style={{ scale, filter }}
        className={`relative flex h-[88%] origin-top flex-col justify-between overflow-hidden rounded-[2rem] p-7 shadow-[0_-20px_50px_-30px_rgba(43,10,17,.55)] ring-1 ring-maroon/10 sm:p-10 lg:p-14 ${tones[i % tones.length]}`}
      >
        <div className="flex items-start justify-between gap-6">
          <span className="text-xs font-extrabold uppercase tracking-[0.24em] opacity-60">Step {i + 1} of {total}</span>
          <span className="font-display text-[3.6rem] font-medium italic leading-[0.8] opacity-90 sm:text-[6rem] lg:text-[7.5rem]">
            0{i + 1}
          </span>
        </div>
        <div className="-mt-6 flex min-h-0 flex-1 items-center py-3 sm:-mt-10 lg:-mt-16">
          <div className="h-full max-h-[9.5rem] w-full sm:max-h-[12rem] lg:max-h-[15rem]">
            <ProcessArt step={i % 4} accent={accents[i % 4]} />
          </div>
        </div>
        <div>
          <h3 className="max-w-xl text-4xl leading-[1.02] tracking-tight sm:text-5xl lg:text-6xl">{step.title}</h3>
          <p className="mt-4 max-w-lg text-base leading-relaxed opacity-75 sm:text-lg">{step.text}</p>
        </div>
      </motion.article>
    </div>
  );
}

/** "How it works": the step cards stack on top of each other as you scroll. */
export function Process({ index = "05" }: { index?: string }) {
  const { process } = useSite();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const total = process.steps.length;

  return (
    <section className="relative bg-cream py-24 lg:py-36">
      <div className="mx-auto grid max-w-[1500px] gap-12 px-5 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <SectionHeading align="left" index={index} eyebrow={process.eyebrow} title={process.title} />
            <p className="mt-6 max-w-sm text-ember-soft">
              {process.text}
            </p>
          </div>
        </div>
        <div ref={ref} className="lg:col-span-8">
          {process.steps.map((_, i) => (
            <StepCard key={i} i={i} total={total} progress={scrollYProgress} />
          ))}
        </div>
      </div>
    </section>
  );
}
