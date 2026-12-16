import type { Metadata } from "next";
import { faqs } from "@/data/content";
import { img } from "@/data/images";
import { PageHero } from "@/components/layout/PageHero";
import { FaqList } from "@/components/home/FaqList";
import { CtaBand } from "@/components/home/CtaBand";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Answers to common questions about booking ARK Caterers: menus, guest counts, service areas, staff and more.",
  alternates: { canonical: "/faq" },
};

const bookingInfo = [
  { t: "Welcome drink", d: "Grape or mango juice is included with wedding menus." },
  { t: "Buffet setup", d: "Quoted separately from the menu, so you only pay for what you need." },
  { t: "Leaf cleaning & table frills", d: "Available on request at an additional cost." },
  { t: "Allergies & diet", d: "Tell us about allergies or dietary needs when you book." },
];

export default function FaqPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  return (
    <>
      <PageHero crumb="FAQ" eyebrow="Good to know" title="Questions & Answers" image={img.chafingDishes} />
      <section className="py-24">
        <div className="mx-auto grid max-w-7xl gap-16 px-5 lg:grid-cols-[1.6fr_1fr] lg:px-8">
          <FaqList />
          <aside className="h-fit rounded-3xl bg-maroon p-8 text-ivory lg:sticky lg:top-32">
            <p className="eyebrow text-gold">Booking information</p>
            <dl className="mt-6 space-y-5">
              {bookingInfo.map((b) => (
                <div key={b.t} className="border-b border-gold/20 pb-5 last:border-0 last:pb-0">
                  <dt className="font-display text-xl text-gold-light">{b.t}</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-ivory/80">{b.d}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </section>
      <CtaBand title="Still have a question?" text="Call or WhatsApp us. We are happy to help you plan." />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
