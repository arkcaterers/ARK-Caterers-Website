"use client";

import { motion } from "motion/react";
import { BadgeCheck, ChefHat, Clock3, Droplet, FileText, Hand, Leaf, ShieldCheck, Sparkles, type LucideIcon } from "lucide-react";
import { useSite } from "@/components/SiteProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const icons: LucideIcon[] = [ChefHat, Sparkles, Clock3, BadgeCheck, FileText];
const badgeIcons: LucideIcon[] = [Leaf, ShieldCheck, Hand, Droplet];

/** The last card fills what is left of its row (4 columns after the first 4 cards, which sit beside the big one). */
const lastSpan: Record<number, string> = { 1: "lg:col-span-4", 2: "lg:col-span-3", 3: "lg:col-span-2", 0: "" };

function spot(e: React.PointerEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--sx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--sy", `${e.clientY - r.top}px`);
}

export function WhyUs({ index = "04" }: { index?: string }) {
  const { promises } = useSite();
  const rest = promises.items;

  return (
    <section className="relative bg-ivory py-24 lg:py-36">
      <div className="mx-auto max-w-[1500px] px-5 sm:px-8">
        <SectionHeading align="left" index={index} eyebrow={promises.eyebrow} title={promises.title} />

        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Reveal variant="scale" className="md:col-span-2 lg:row-span-2">
            <article
              onPointerMove={spot}
              className="spotlight relative flex h-full min-h-[26rem] flex-col justify-between overflow-hidden rounded-[2rem] bg-maroon p-7 text-ivory lg:p-10"
            >
              <div>
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-gold text-maroon-950">
                  <ShieldCheck className="h-6 w-6" aria-hidden />
                </span>
                <h3 className="mt-8 text-4xl leading-tight tracking-tight lg:text-6xl">{promises.mainTitle}</h3>
                <p className="mt-4 max-w-md text-lg leading-relaxed text-ivory/75">{promises.mainText}</p>
              </div>
              <ul className="mt-10 flex flex-wrap gap-2.5">
                {promises.badges.map((label, i) => {
                  const Icon = badgeIcons[i % badgeIcons.length];
                  return (
                  <motion.li
                    key={label}
                    initial={{ opacity: 0, y: 20, rotate: i % 2 ? 4 : -4 }}
                    whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.3 + i * 0.1 }}
                    whileHover={{ y: -4, scale: 1.04 }}
                    className="inline-flex items-center gap-2 rounded-full bg-ivory px-4 py-2.5 text-sm font-bold text-maroon"
                  >
                    <Icon className="h-4 w-4 text-gold-deep" aria-hidden />
                    {label}
                  </motion.li>
                  );
                })}
              </ul>
            </article>
          </Reveal>

          {rest.map((p, i) => {
            const Icon = icons[i % icons.length];
            const last = i === rest.length - 1;
            const wide = last ? `${rest.length % 2 ? "md:col-span-2" : ""} ${i >= 4 ? lastSpan[(i - 3) % 4] : ""}` : "";
            return (
              <Reveal key={i} delay={(i % 2) * 100} className={wide}>
                <article
                  onPointerMove={spot}
                  className="spotlight group relative flex h-full flex-col overflow-hidden rounded-[2rem] bg-sand/60 p-7 ring-1 ring-maroon/[0.07] transition duration-500 hover:-translate-y-1 hover:ring-gold/50"
                >
                  <div className="flex items-start justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-ivory text-maroon ring-1 ring-maroon/10 transition duration-500 group-hover:-rotate-12 group-hover:bg-maroon group-hover:text-gold">
                      <Icon className="h-5 w-5" aria-hidden />
                    </span>
                    <span className="text-xs font-extrabold tabular-nums text-maroon/30">0{i + 1}</span>
                  </div>
                  <h3 className="mt-6 text-[1.7rem] leading-tight text-maroon">{p.title}</h3>
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-ember-soft">{p.text}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
