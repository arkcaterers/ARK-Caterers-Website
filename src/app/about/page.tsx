import Image from "next/image";
import { getSite, pageMetadata } from "@/lib/liveSite";
import { sized } from "@/lib/content";
import { PageHero } from "@/components/layout/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Ornament } from "@/components/ui/Ornament";
import { WhyUs } from "@/components/home/WhyUs";
import { Process } from "@/components/home/Process";
import { Testimonials } from "@/components/home/Testimonials";
import { CtaBand } from "@/components/home/CtaBand";

export const generateMetadata = () => pageMetadata("aboutPage", "/about");

export default async function AboutPage() {
  const { aboutPage: page, nav } = await getSite();
  return (
    <>
      <PageHero
        crumb={nav.find((n) => n.id === "/about")?.label ?? "About"}
        eyebrow={page.eyebrow}
        title={page.title}
        intro={page.intro}
        image={page.photo}
      />

      <section className="py-24 lg:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 lg:grid-cols-2 lg:px-8">
          <Reveal>
            <p className="eyebrow text-gold-deep">{page.whoEyebrow}</p>
            <h2 className="mt-4 text-4xl text-maroon sm:text-5xl">{page.whoTitle}</h2>
            <Ornament className="mt-5" />
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-ember-soft">
              {page.whoText.split(/\n+/).filter(Boolean).map((t, i) => (
                <p key={i}>{t}</p>
              ))}
            </div>
          </Reveal>
          <Reveal delay={120} className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="relative mt-12 aspect-[3/4] overflow-hidden rounded-t-full">
                <Image src={sized(page.photo1.src, 800)} alt={page.photo1.alt} fill sizes="25vw" className="object-cover" />
              </div>
              <div className="relative aspect-[3/4] overflow-hidden rounded-b-full">
                <Image src={sized(page.photo2.src, 800)} alt={page.photo2.alt} fill sizes="25vw" className="object-cover" />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="relative overflow-hidden bg-maroon py-24 text-ivory lg:py-32">
        <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading dark eyebrow={page.crestEyebrow} title={page.crestTitle} />
          <div className="mt-16 grid items-center gap-14 lg:grid-cols-[1fr_1.3fr]">
            <Reveal className="flex justify-center">
              <Image src="/brand/crest-gold.svg" alt="ARK Caterers crest" width={420} height={392} className="h-auto w-72 lg:w-96" />
            </Reveal>
            <div className="grid gap-6 sm:grid-cols-3 lg:grid-cols-1">
              {page.values.map((v, i) => (
                <Reveal key={i} delay={i * 100} className="rounded-2xl border border-gold/30 p-7">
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
