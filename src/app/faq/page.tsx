import { getSite, pageMetadata } from "@/lib/liveSite";
import { safeJson } from "@/lib/content";
import { PageHero } from "@/components/layout/PageHero";
import { FaqList } from "@/components/home/FaqList";
import { CtaBand } from "@/components/home/CtaBand";

export const generateMetadata = () => pageMetadata("faqPage", "/faq");

export default async function FaqPage() {
  const { faqPage: page, faqs, nav } = await getSite();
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
      <PageHero crumb={nav.find((n) => n.id === "/faq")?.label ?? "FAQ"} eyebrow={page.eyebrow} title={page.title} intro={page.intro} image={page.photo} />
      <section className="py-24">
        <div className="mx-auto grid max-w-7xl gap-16 px-5 lg:grid-cols-[1.6fr_1fr] lg:px-8">
          <FaqList />
          <aside className="h-fit rounded-3xl bg-maroon p-8 text-ivory lg:sticky lg:top-32">
            <p className="eyebrow text-gold">{page.infoTitle}</p>
            <dl className="mt-6 space-y-5">
              {page.info.map((b, i) => (
                <div key={i} className="border-b border-gold/20 pb-5 last:border-0 last:pb-0">
                  <dt className="font-display text-xl text-gold-light">{b.title}</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-ivory/80">{b.text}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </section>
      <CtaBand title={page.ctaTitle} text={page.ctaText} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJson(jsonLd) }} />
    </>
  );
}
