"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { processSteps } from "@/data/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ease } from "@/components/motion/tokens";

export function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 55%"] });
  const line = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  const lineH = useTransform(line, [0, 1], ["0%", "100%"]);

  return (
    <section className="relative overflow-hidden bg-leaf py-24 text-ivory lg:py-32">
      <div className="pattern-arch absolute inset-0 opacity-[0.07]" aria-hidden />
      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading dark eyebrow="How it works" title="From first call to the last plate" />
        <div ref={ref} className="relative mt-16">
          {/* the gold thread draws itself as you scroll */}
          <div className="absolute left-0 right-0 top-8 hidden h-px bg-gold/20 lg:block" aria-hidden />
          <motion.div className="absolute left-0 top-8 hidden h-px origin-left bg-gold lg:block" style={{ scaleX: line, right: 0 }} aria-hidden />
          <div className="absolute bottom-0 left-8 top-0 w-px bg-gold/20 lg:hidden" aria-hidden />
          <motion.div className="absolute left-8 top-0 w-px bg-gold lg:hidden" style={{ height: lineH }} aria-hidden />

          <ol className="relative grid gap-12 md:grid-cols-2 lg:grid-cols-4 lg:gap-10">
            {processSteps.map((step, i) => (
              <motion.li
                key={step.title}
                className="relative pl-24 lg:pl-0"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -15% 0px" }}
                transition={{ duration: 0.8, ease, delay: i * 0.12 }}
              >
                <motion.span
                  className="absolute left-0 top-0 flex h-16 w-16 items-center justify-center rounded-full border border-gold bg-leaf font-display text-3xl text-gold lg:relative"
                  initial={{ scale: 0.4, rotate: -90 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  viewport={{ once: true, margin: "0px 0px -15% 0px" }}
                  transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.15 + i * 0.12 }}
                  whileHover={{ scale: 1.08, backgroundColor: "#B89352", color: "#340C14" }}
                >
                  {i + 1}
                </motion.span>
                <h3 className="text-2xl lg:mt-6">{step.title}</h3>
                <p className="mt-3 leading-relaxed text-ivory/75">{step.text}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
