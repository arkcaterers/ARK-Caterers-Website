import { getSite, pageMetadata } from "@/lib/liveSite";
import { PageHero } from "@/components/layout/PageHero";
import { Testimonials } from "@/components/home/Testimonials";
import { CtaBand } from "@/components/home/CtaBand";

export const generateMetadata = () => pageMetadata("reviewsPage", "/reviews");

export default async function ReviewsPage() {
  const { reviewsPage: page, nav } = await getSite();
  return (
    <>
      <PageHero
        crumb={nav.find((n) => n.id === "/reviews")?.label ?? "Reviews"}
        eyebrow={page.eyebrow}
        title={page.title}
        intro={page.intro}
        image={page.photo}
      />
      <Testimonials limit={50} showHeading={false} />
      <CtaBand title={page.ctaTitle} />
    </>
  );
}
