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

export default function HomePage() {
  return (
    <>
      <Hero />
      <OccasionsMarquee />
      <AboutIntro />
      <ServicesGrid />
      <SignatureDishes />
      <WhyUs />
      <Process />
      <GalleryPreview />
      <Testimonials />
      <AreasAndFaq />
      <CtaBand />
    </>
  );
}
