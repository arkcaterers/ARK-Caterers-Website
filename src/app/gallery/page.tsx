import type { Metadata } from "next";
import { img } from "@/data/images";
import { PageHero } from "@/components/layout/PageHero";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { CtaBand } from "@/components/home/CtaBand";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Photos of feasts, biryani, tiffin, grills and sweets from the ARK Caterers kitchen.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        crumb="Gallery"
        eyebrow="A feast for the eyes"
        title="Gallery"
        intro="Plates, spreads and celebrations from our kitchen."
        image={img.appamThali}
      />
      <section className="py-20 lg:py-24">
        <GalleryGrid />
      </section>
      <CtaBand />
    </>
  );
}
