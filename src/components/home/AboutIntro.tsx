import Image from "next/image";
import { img } from "@/data/images";
import { dishCount, menu } from "@/data/menu";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Ornament } from "@/components/ui/Ornament";
import { Parallax } from "@/components/motion/Parallax";
import { CountUp } from "@/components/motion/CountUp";

export function AboutIntro() {
  const stats = [
    { value: `${Math.floor(dishCount / 10) * 10}+`, label: "Dishes on our menu" },
    { value: `${menu.length}`, label: "Menu categories" },
    { value: "Veg", label: "& non-veg menus" },
    { value: "Fresh", label: "Cooked on the day" },
  ];
  return (
    <section id="story" className="relative scroll-mt-20 overflow-hidden py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 lg:grid-cols-2 lg:px-8">
        <Reveal className="relative" variant="scale">
          <Parallax offset={50} className="frame-gold aspect-[4/5] rounded-t-full">
            <Image src={img.tamilThaliTall.src + "&w=1200"} alt={img.tamilThaliTall.alt} fill sizes="(min-width:1024px) 40vw, 90vw" className="object-cover" />
          </Parallax>
          <Reveal delay={350} variant="right" className="absolute -bottom-8 -right-2 w-[46%] overflow-hidden rounded-2xl border-[6px] border-ivory shadow-2xl sm:-right-8">
            <div className="relative aspect-square">
              <Image src={img.biryaniSpoon.src + "&w=700"} alt={img.biryaniSpoon.alt} fill sizes="25vw" className="object-cover transition duration-700 hover:scale-110" />
            </div>
          </Reveal>
          <div className="animate-float-soft absolute -left-3 top-10 rounded-2xl bg-maroon px-5 py-4 text-ivory shadow-xl sm:-left-8">
            <p className="font-display text-4xl text-gold">Chennai</p>
            <p className="eyebrow mt-1 text-[0.6rem] text-ivory/80">Tamil Nadu</p>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <p className="eyebrow text-gold-deep">Our story</p>
            <h2 className="mt-4 text-4xl text-maroon sm:text-5xl lg:text-[3.4rem]">
              A royal kitchen, <em className="text-burgundy">with a family heart.</em>
            </h2>
            <Ornament className="mt-5" />
          </Reveal>
          <Reveal delay={100}>
            <p className="mt-6 text-lg leading-relaxed text-ember-soft">
              ARK Caterers began with a simple belief: the food at your celebration should taste like it was cooked
              at home, by people who care, only on a grander scale. Our recipes come from Tamil kitchens: the slow
              Chettinad masalas, the tamarind-dark vatha kulambu, the biryani that perfumes the whole hall.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-ember-soft">
              Whether it is a banana-leaf virundhu for a thousand wedding guests or lunch boxes for a busy office, we
              plan, cook and serve every meal with the same promise: <strong className="font-semibold text-maroon">you celebrate, we take care.</strong>
            </p>
          </Reveal>
          <Reveal delay={200}>
            <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-gold/40 pt-8 sm:grid-cols-4">
              {stats.map((s) => (
                <div key={s.label}>
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="font-display text-4xl font-semibold text-maroon"><CountUp value={s.value} /></dd>
                  <dd className="mt-1 text-xs leading-snug text-ember-soft">{s.label}</dd>
                </div>
              ))}
            </dl>
            <ButtonLink href="/about" variant="maroon" className="mt-10">
              Read our story
            </ButtonLink>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
