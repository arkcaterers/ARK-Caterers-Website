import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { CtaBand } from "@/components/home/CtaBand";

export const metadata: Metadata = {
  title: "Gallery",
  description: "The ARK Caterers gallery. New photos coming soon.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        crumb="Gallery"
        eyebrow="A feast for the eyes"
        title="Gallery"
        intro="You celebrate, we take care."
      />
      <section className="py-20 lg:py-24">
        <GalleryGrid />
      </section>
      <CtaBand />
    </>
  );
}
