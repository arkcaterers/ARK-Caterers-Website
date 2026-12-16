import type { Metadata } from "next";
import Image from "next/image";
import { img } from "@/data/images";
import { site } from "@/lib/site";
import { PageHero } from "@/components/layout/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Ornament } from "@/components/ui/Ornament";
import { WhyUs } from "@/components/home/WhyUs";
import { Process } from "@/components/home/Process";
import { Testimonials } from "@/components/home/Testimonials";
import { CtaBand } from "@/components/home/CtaBand";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "The story behind ARK Caterers, a Chennai catering kitchen bringing home-style Tamil cooking to weddings, family functions and corporate events.",
  alternates: { canonical: "/about" },
};

const values = [
  {
    title: "Tradition",
    text: "Recipes passed down through Tamil kitchens, cooked the slow way, with whole spices ground fresh.",
  },
  {
    title: "Heart",
    text: "We cook for your guests the way we would cook for our own family: generously, and with care.",
  },
  {
    title: "Royalty",
    text: "Every guest is treated like royalty, from the welcome drink to the beeda at the end of the meal.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumb="About"
        eyebrow="Our story"
        title="A Royal Kitchen"
        intro="Home-style Tamil cooking, served on the scale of a celebration."
        image={img.appamSpread}
      />

      <section className="py-24 lg:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 lg:grid-cols-2 lg:px-8">
          <Reveal>
            <p className="eyebrow text-gold-deep">Who we are</p>
            <h2 className="mt-4 text-4xl text-maroon sm:text-5xl">You celebrate. We take care.</h2>
            <Ornament className="mt-5" />
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-ember-soft">
              <p>
                {site.name} is a {site.city}-based catering kitchen built on one idea: the food at your celebration
                should feel personal. It should taste like the meals you grew up with, only grander, and it should
                arrive on time, hot, and served with a smile.
              </p>
              <p>
                Our menu brings together the best of Tamil cooking: banana-leaf virundhu with sambar, rasam and
                vatha kulambu; Chettinad mutton and kola urundai; seafood from the coast; and the slow-cooked biryani
                that has become our signature.
              </p>
              <p>
                We plan every event with you, cook fresh on the day, and look after the details: serving staff,
                banana leaves, live counters and the clean-up, so you can be with your guests.
              </p>
            </div>
          </Reveal>
          <Reveal delay={120} className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="relative mt-12 aspect-[3/4] overflow-hidden rounded-t-full">
                <Image src={img.tiffinSpread.src + "&w=800"} alt={img.tiffinSpread.alt} fill sizes="25vw" className="object-cover" />
              </div>
              <div className="relative aspect-[3/4] overflow-hidden rounded-b-full">
                <Image src={img.biryaniServe.src + "&w=800"} alt={img.biryaniServe.alt} fill sizes="25vw" className="object-cover" />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="relative overflow-hidden bg-maroon py-24 text-ivory lg:py-32">
        <div className="pattern-arch absolute inset-0 opacity-[0.06]" aria-hidden />
        <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading dark eyebrow="Our emblem" title="What the crest stands for" />
          <div className="mt-16 grid items-center gap-14 lg:grid-cols-[1fr_1.3fr]">
            <Reveal className="flex justify-center">
              <Image src="/brand/submark-gold.png" alt="ARK Caterers crest" width={420} height={392} className="h-auto w-72 lg:w-96" />
            </Reveal>
            <div className="grid gap-6 sm:grid-cols-3 lg:grid-cols-1">
              {values.map((v, i) => (
                <Reveal key={v.title} delay={i * 100} className="rounded-2xl border border-gold/30 p-7">
                  <h3 className="text-3xl text-gold">{v.title}</h3>
                  <p className="mt-2 leading-relaxed text-ivory/80">{v.text}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <WhyUs />
      <Process />
      <Testimonials />
      <CtaBand />
    </>
  );
}
