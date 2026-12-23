import Image from "next/image";
import { getSiteMenu } from "@/lib/liveMenu";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Parallax } from "@/components/motion/Parallax";
import { CountUp } from "@/components/motion/CountUp";
import { ScrollText } from "@/components/motion/ScrollText";

export async function AboutIntro() {
  const dishCount = (await getSiteMenu()).categories.reduce((n, c) => n + c.dishes.length, 0);
  const stats = [
    { value: `${Math.floor(dishCount / 10) * 10}+`, label: "Dishes to choose from" },
    { value: "100%", label: "Served on fresh banana leaf" },
    { value: "200+", label: "Guests: ice cream on us" },
    { value: "Fresh", label: "Cooked on the day, never reheated" },
  ];
  return (
    <section id="story" className="relative scroll-mt-24 overflow-hidden bg-ivory pb-24 pt-16 lg:pb-36 lg:pt-28">
      <div className="mx-auto grid max-w-[1500px] gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        {/* Arches */}
        <div className="relative lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <p className="eyebrow inline-flex items-center gap-3 text-gold-deep">
              <span className="tabular-nums text-maroon/40">(01)</span>
              <span className="h-px w-8 bg-gold-deep" aria-hidden />
              Our story
            </p>
            <h2 className="sr-only">Our story</h2>
            <div className="relative mt-8 grid grid-cols-[1.25fr_1fr] items-end gap-4 sm:gap-6">
              <Reveal variant="scale">
                <Parallax offset={40} className="aspect-[1102/1282]">
                  <Image
                    src="/photos/arch-hall.webp"
                    alt="ARK servers in maroon waistcoats serving guests at long banana-leaf tables"
                    fill
                    sizes="(min-width:1024px) 24vw, 55vw"
                    className="object-contain"
                  />
                </Parallax>
              </Reveal>
              <Reveal variant="scale" delay={200} className="-mb-10">
                <Parallax offset={80} className="aspect-[760/1212]">
                  <Image
                    src="/photos/arch-biriyani.webp"
                    alt="Hot biriyani served from a steel basin onto banana leaves"
                    fill
                    sizes="(min-width:1024px) 18vw, 42vw"
                    className="object-contain"
                  />
                </Parallax>
              </Reveal>
            </div>
          </div>
        </div>

        {/* Manifesto */}
        <div className="lg:col-span-7 lg:pl-6 lg:pt-24">
          <ScrollText
            className="font-display text-[1.85rem] leading-[1.22] tracking-[-0.02em] text-maroon sm:text-[2.6rem] lg:text-[3.1rem]"
            parts={[
              "ARK began with a simple belief: the food at your celebration should taste like it was cooked",
              { text: "at home,", accent: true },
              "by people who care, only on a",
              { text: "royal scale.", accent: true },
              "Every guest gets a fresh banana leaf, every dish is cooked on the day, and every server wears gloves and a hair net.",
            ]}
          />

          <dl className="mt-16 grid grid-cols-2 border-t border-maroon/15 sm:grid-cols-4">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 90} className="border-b border-maroon/10 py-6 pr-4 sm:border-b-0 sm:border-r sm:last:border-r-0 sm:[&:not(:first-child)]:pl-5">
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-display text-5xl font-medium tracking-tight text-maroon lg:text-6xl">
                  <CountUp value={s.value} />
                </dd>
                <dd className="mt-2 text-sm leading-snug text-ember-soft">{s.label}</dd>
              </Reveal>
            ))}
          </dl>

          <Reveal delay={200} className="mt-12 flex flex-wrap items-center gap-6">
            <ButtonLink href="/about" variant="maroon">
              Read our story
            </ButtonLink>
            <p className="max-w-xs text-sm text-ember-soft">
              Our kitchen is in Avadi, Chennai. We cook, serve and clean up, so you can celebrate.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
