import type { Metadata } from "next";
import { img } from "@/data/images";
import { PageHero } from "@/components/layout/PageHero";
import { Testimonials } from "@/components/home/Testimonials";
import { CtaBand } from "@/components/home/CtaBand";

export const metadata: Metadata = {
  title: "Reviews",
  description: "Feedback from families and companies who celebrated with ARK Caterers.",
  alternates: { canonical: "/reviews" },
};

export default function ReviewsPage() {
  return (
    <>
      <PageHero
        crumb="Reviews"
        eyebrow="Kind words"
        title="Guest Feedback"
        intro="Every celebration we cater is a promise kept. Here is what our guests have to say."
        image={img.sadhya}
      />
      <Testimonials limit={50} showHeading={false} />
      <CtaBand title="Let's make your event the next story." />
    </>
  );
}
