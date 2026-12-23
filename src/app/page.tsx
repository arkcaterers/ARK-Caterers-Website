import type { ReactNode } from "react";
import { Fragment } from "react";
import { Hero } from "@/components/home/Hero";
import { OccasionsMarquee } from "@/components/home/OccasionsMarquee";
import { AboutIntro } from "@/components/home/AboutIntro";
import { ServicesGrid } from "@/components/home/ServicesGrid";
import { SignatureDishes } from "@/components/home/SignatureDishes";
import { WhyUs } from "@/components/home/WhyUs";
import { Process } from "@/components/home/Process";
import { GalleryPreview } from "@/components/home/GalleryPreview";
import { Testimonials } from "@/components/home/Testimonials";
import { AreasAndFaq } from "@/components/home/AreasAndFaq";
import { CtaBand } from "@/components/home/CtaBand";
import { getSite } from "@/lib/liveSite";

/** Each section takes the next number(s) shown before its small title, e.g. (03). */
const sections: Record<string, (next: () => string) => ReactNode> = {
  hero: () => <Hero />,
  ribbons: () => <OccasionsMarquee />,
  story: (n) => <AboutIntro index={n()} />,
  services: (n) => <ServicesGrid index={n()} />,
  feast: (n) => <SignatureDishes index={n()} />,
  promises: (n) => <WhyUs index={n()} />,
  process: (n) => <Process index={n()} />,
  gallery: (n) => <GalleryPreview index={n()} />,
  reviews: (n) => <Testimonials index={n()} />,
  areas: (n) => <AreasAndFaq index={n()} index2={n()} />,
  cta: () => <CtaBand />,
};

/** The sections in the order set in the app, without the hidden ones. */
export default async function HomePage() {
  const { home } = await getSite();
  let count = 0;
  const next = () => String(++count).padStart(2, "0");
  const shown = home.filter((s) => s.show && sections[s.id]);
  // Without the big opening section the first one needs room below the header.
  return (
    <div className={shown[0]?.id === "hero" ? "" : "bg-ivory pt-24"}>
      {shown.map((s) => (
        <Fragment key={s.id}>{sections[s.id](next)}</Fragment>
      ))}
    </div>
  );
}
