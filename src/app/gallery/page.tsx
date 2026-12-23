import { getSite, pageMetadata } from "@/lib/liveSite";
import { PageHero } from "@/components/layout/PageHero";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { CtaBand } from "@/components/home/CtaBand";

export const generateMetadata = () => pageMetadata("galleryPage", "/gallery");

export default async function GalleryPage() {
  const { galleryPage: page, nav } = await getSite();
  return (
    <>
      <PageHero
        crumb={nav.find((n) => n.id === "/gallery")?.label ?? "Gallery"}
        eyebrow={page.eyebrow}
        title={page.title}
        intro={page.intro}
        image={page.photo}
      />
      <section className="py-20 lg:py-24">
        <GalleryGrid />
      </section>
      <CtaBand />
    </>
  );
}
