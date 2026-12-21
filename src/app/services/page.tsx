import type { Metadata } from "next";
import Image from "next/image";
import { Check } from "lucide-react";
import { services } from "@/data/content";
import { img } from "@/data/images";
import { PageHero } from "@/components/layout/PageHero";
import { ButtonLink } from "@/components/ui/Button";
import { Ornament } from "@/components/ui/Ornament";
import { Reveal } from "@/components/ui/Reveal";
import { Process } from "@/components/home/Process";
import { StickyBar } from "@/components/ui/StickyBar";
import { CtaBand } from "@/components/home/CtaBand";

export const metadata: Metadata = {
  title: "Catering Services",
  description:
    "Wedding catering, family functions, corporate events, daily office meals, bulk biryani orders and live counters across Chennai.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        crumb="Services"
        eyebrow="What we do"
        title="Catering Services"
        intro="One kitchen, every kind of celebration. Choose the service you need, and we will shape the menu around you."
        image={img.buffet}
      />

      <StickyBar as="nav" label="Services">
        <ul className="no-scrollbar mx-auto flex max-w-7xl gap-2 overflow-x-auto px-5 py-3 lg:justify-center lg:px-8">
          {services.map((s) => (
            <li key={s.slug} className="shrink-0">
              <a href={`#${s.slug}`} className="block rounded-full bg-cream px-4 py-2 text-sm font-semibold text-maroon ring-1 ring-maroon/10 transition hover:-translate-y-0.5 hover:bg-maroon hover:text-ivory hover:ring-maroon">
                {s.title}
              </a>
            </li>
          ))}
        </ul>
      </StickyBar>

      <div className="py-12 lg:py-20">
        {services.map((s, i) => (
          <section key={s.slug} id={s.slug} className="scroll-mt-40 py-12 lg:py-16">
            <div className={`mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-2 lg:gap-20 lg:px-8`}>
              <Reveal className={`relative ${i % 2 ? "lg:order-2" : ""}`}>
                <div className="frame-gold relative aspect-[5/4] overflow-hidden rounded-[2rem]">
                  <Image src={s.image.src + "&w=1200"} alt={s.image.alt} fill sizes="(min-width:1024px) 45vw, 90vw" className="object-cover" />
                </div>
                <span className="absolute -top-6 left-6 font-display text-8xl font-semibold text-gold/30" aria-hidden>
                  0{i + 1}
                </span>
              </Reveal>
              <Reveal delay={100}>
                <p className="eyebrow text-gold-deep">Service 0{i + 1}</p>
                <h2 className="mt-3 text-4xl text-maroon sm:text-5xl">{s.title}</h2>
                <Ornament className="mt-5" />
                <p className="mt-6 text-lg leading-relaxed text-ember-soft">{s.description}</p>
                <ul className="mt-7 space-y-3">
                  {s.points.map((p) => (
                    <li key={p} className="flex gap-3">
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-maroon text-gold">
                        <Check className="h-3.5 w-3.5" aria-hidden />
                      </span>
                      <span className="text-ember">{p}</span>
                    </li>
                  ))}
                </ul>
                <ButtonLink href={`/contact?event=${encodeURIComponent(s.title)}`} variant="maroon" className="mt-9">
                  Enquire now
                </ButtonLink>
              </Reveal>
            </div>
          </section>
        ))}
      </div>

      <Process />
      <CtaBand />
    </>
  );
}
