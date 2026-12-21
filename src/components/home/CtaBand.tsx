"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "motion/react";
import { ArrowUpRight, Clock, Phone, Sparkles } from "lucide-react";
import { site, whatsappLink, defaultWhatsappMessage } from "@/lib/site";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { SplitWords } from "@/components/motion/SplitWords";
import { VelocityMarquee } from "@/components/motion/Marquee";
import { ease } from "@/components/motion/tokens";

const actions = [
  {
    key: "quote",
    href: "/contact",
    title: "Get a free quote",
    sub: "Your menu and a clear price, usually within a few hours",
    primary: true,
  },
  {
    key: "whatsapp",
    href: whatsappLink(defaultWhatsappMessage),
    title: "WhatsApp us",
    sub: "Chat with our team, share your date and guest count",
    external: true,
  },
  {
    key: "call",
    href: site.phoneHref,
    title: `Call ${site.phone.replace("+91 ", "")}`,
    sub: site.hours,
  },
] as const;

/**
 * Closing call-to-action shown at the bottom of every page, before the footer.
 * An inset maroon panel: headline on the left, three action cards on the
 * right, and the brand slogan drifting along the bottom edge.
 */
export function CtaBand({ title, text }: { title?: string; text?: string }) {
  const mx = useMotionValue(70);
  const my = useMotionValue(30);
  const sx = useSpring(mx, { stiffness: 60, damping: 20 });
  const sy = useSpring(my, { stiffness: 60, damping: 20 });
  const light = useMotionTemplate`radial-gradient(34rem 34rem at ${sx}% ${sy}%, rgba(186,145,79,.26), transparent 62%)`;

  return (
    <section className="bg-ivory px-3 py-14 sm:px-5 lg:px-8 lg:py-24">
      <motion.div
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          mx.set(((e.clientX - r.left) / r.width) * 100);
          my.set(((e.clientY - r.top) / r.height) * 100);
        }}
        initial={{ opacity: 0, y: 40, scale: 0.98 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, margin: "0px 0px -10% 0px" }}
        transition={{ duration: 1, ease }}
        className="relative isolate mx-auto max-w-[1500px] overflow-hidden rounded-[2rem] bg-maroon text-ivory shadow-[0_40px_80px_-40px_rgba(43,10,17,.8)] ring-1 ring-gold/20 lg:rounded-[2.75rem]"
      >
        <motion.div className="absolute inset-0 -z-10" style={{ background: light }} aria-hidden />
        {/* hairline gold frame inside the panel */}
        <div className="pointer-events-none absolute inset-3 rounded-[1.6rem] border border-gold/15 lg:inset-4 lg:rounded-[2.3rem]" aria-hidden />

        <div className="grid gap-10 px-6 pb-10 pt-10 sm:px-10 sm:pt-12 lg:grid-cols-12 lg:gap-12 lg:px-16 lg:pb-14 lg:pt-16">
          {/* Headline */}
          <div className="lg:col-span-7">
            <p className="flex items-center gap-3 text-[0.62rem] font-extrabold uppercase tracking-[0.2em] text-gold sm:text-[0.68rem] sm:tracking-[0.3em]">
              <Image src="/brand/crest-gold.svg" alt="" width={34} height={32} className="h-auto w-8" />
              {site.tagline}
            </p>

            <h2 className="mt-7 text-[2.7rem] leading-[0.98] tracking-[-0.035em] sm:text-6xl lg:text-[5rem]">
              {title ? (
                <SplitWords text={title} trigger="view" stagger={0.05} />
              ) : (
                <>
                  <SplitWords text="Let's plan" trigger="view" className="block" />
                  <SplitWords text="your feast." trigger="view" delay={0.15} className="block italic text-gold" />
                </>
              )}
            </h2>

            <p className="mt-6 max-w-lg text-base leading-relaxed text-ivory/75 sm:text-lg">
              {text ??
                "Tell us your date, guest count and favourite dishes. We plan the menu, cook fresh on the day and serve every guest on the leaf."}
            </p>

            <ul className="mt-8 flex flex-wrap gap-2">
              {["Fresh banana leaf", "Cooked on the day", "Gloved service"].map((t, i) => (
                <motion.li
                  key={t}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, ease, delay: 0.3 + i * 0.08 }}
                  className="inline-flex items-center gap-1.5 rounded-full bg-ivory/[0.07] px-3.5 py-2 text-xs font-bold text-ivory/85 ring-1 ring-ivory/10"
                >
                  <Sparkles className="h-3 w-3 text-gold" aria-hidden />
                  {t}
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Actions */}
          <div className="flex flex-col justify-end gap-3 lg:col-span-5">
            {actions.map((a, i) => {
              const primary = "primary" in a && a.primary;
              const inner = (
                <>
                  <span
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full transition-transform duration-500 group-hover:-rotate-12 group-hover:scale-110 ${
                      primary ? "bg-maroon text-gold" : "bg-ivory/10 text-gold"
                    }`}
                  >
                    {a.key === "quote" ? (
                      <ArrowUpRight className="h-5 w-5" aria-hidden />
                    ) : a.key === "whatsapp" ? (
                      <WhatsAppIcon className="h-5 w-5 text-[#5ee08f]" />
                    ) : (
                      <Phone className="h-5 w-5" aria-hidden />
                    )}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className={`block font-display text-[1.45rem] leading-tight sm:text-[1.6rem] ${primary ? "text-maroon-950" : "text-ivory"}`}>
                      {a.title}
                    </span>
                    <span className={`mt-0.5 flex items-center gap-1.5 text-[0.8rem] leading-snug ${primary ? "text-maroon-950/70" : "text-ivory/55"}`}>
                      {a.key === "call" ? <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden /> : null}
                      {a.sub}
                    </span>
                  </span>
                  <ArrowUpRight
                    className={`h-5 w-5 shrink-0 transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 ${
                      primary ? "text-maroon-950" : "text-gold"
                    }`}
                    aria-hidden
                  />
                </>
              );
              const cls = `group relative flex items-center gap-4 overflow-hidden rounded-[1.4rem] p-4 transition duration-500 hover:-translate-y-1 sm:p-5 ${
                primary
                  ? "sheen bg-gold shadow-[0_24px_50px_-24px_rgba(186,145,79,.9)] hover:bg-gold-light"
                  : "bg-ivory/[0.06] ring-1 ring-ivory/10 hover:bg-ivory/[0.1] hover:ring-gold/40"
              }`;
              return (
                <motion.div
                  key={a.key}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                  transition={{ duration: 0.8, ease, delay: 0.15 + i * 0.1 }}
                >
                  {a.key === "quote" ? (
                    <Link href={a.href} className={cls}>
                      {inner}
                    </Link>
                  ) : (
                    <a
                      href={a.href}
                      className={cls}
                      {...("external" in a && a.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    >
                      {inner}
                    </a>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Slogan ribbon along the bottom edge */}
        <div className="border-t border-ivory/10 py-5 lg:py-6" aria-hidden>
          <VelocityMarquee baseVelocity={-1.2}>
            {[0, 1, 2].map((k) => (
              <span key={k} className="flex items-center gap-6 whitespace-nowrap pr-6 font-display text-3xl tracking-tight sm:text-5xl lg:text-6xl">
                <span className="text-ivory/90">You celebrate,</span>
                <span className="italic text-gold">we take care.</span>
                <span className="h-2 w-2 rotate-45 bg-gold/70" />
              </span>
            ))}
          </VelocityMarquee>
        </div>
      </motion.div>
    </section>
  );
}
