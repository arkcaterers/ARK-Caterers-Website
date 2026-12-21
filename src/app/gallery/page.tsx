import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { CtaBand } from "@/components/home/CtaBand";

export const metadata: Metadata = {
  title: "Gallery",
  description: "ARK Caterers posters and photos: chicken and mutton biriyani on the banana leaf, wedding feasts and our serving team.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        crumb="Gallery"
        eyebrow="A feast for the eyes"
        title="Gallery"
        intro="Biriyani on the leaf, celebrations and our posters. You celebrate, we take care."
        image={{ src: "/gallery/banquet-feast.webp", alt: "" }}
      />
      <section className="py-20 lg:py-24">
        <GalleryGrid />
      </section>
      <CtaBand />
    </>
  );
}
