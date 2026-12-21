import { Quote, Star } from "lucide-react";
import { visibleTestimonials } from "@/data/content";
import { ButtonA } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { whatsappLink } from "@/lib/site";

export function Testimonials({ limit = 3, showHeading = true }: { limit?: number; showHeading?: boolean }) {
  const items = visibleTestimonials.slice(0, limit);
  return (
    <section className="bg-cream py-24 lg:py-36">
      <div className="mx-auto max-w-[1500px] px-5 sm:px-8">
        {showHeading ? (
          <SectionHeading index="07" eyebrow="Kind words" title="What our guests say." />
        ) : null}

        {items.length ? (
          <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {items.map((t, i) => (
              <Reveal
                as="figure"
                key={t.name}
                delay={(i % 3) * 90}
                className="group relative flex flex-col rounded-[2rem] bg-ivory p-8 ring-1 ring-maroon/[0.08] transition duration-500 hover:-translate-y-2 hover:bg-maroon hover:shadow-[0_30px_60px_-30px_rgba(74,18,29,.6)] lg:p-10"
              >
                <Quote className="absolute right-7 top-7 h-10 w-10 text-gold/40 transition duration-500 group-hover:rotate-12 group-hover:text-gold" aria-hidden />
                <div className="flex gap-1 text-gold" aria-label={`${t.rating} out of 5 stars`}>
                  {Array.from({ length: t.rating }).map((_, k) => (
                    <Star key={k} className="h-4 w-4 fill-current" aria-hidden />
                  ))}
                </div>
                <blockquote className="mt-5 flex-1 font-display text-[1.4rem] leading-snug text-maroon transition-colors duration-500 group-hover:text-ivory">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-7 border-t border-maroon/10 pt-5 transition-colors duration-500 group-hover:border-ivory/15">
                  <p className="font-bold text-ember transition-colors duration-500 group-hover:text-gold">{t.name}</p>
                  <p className="text-sm text-ember-soft transition-colors duration-500 group-hover:text-ivory/60">
                    {t.event} · {t.location}
                  </p>
                </figcaption>
              </Reveal>
            ))}
          </div>
        ) : (
          <Reveal className="mx-auto mt-12 max-w-xl rounded-3xl bg-cream p-10 text-center ring-1 ring-gold/30">
            <p className="font-display text-2xl text-maroon">Celebrated with us recently?</p>
            <p className="mt-3 text-ember-soft">We would love to hear about it. Share your experience and it may appear here.</p>
            <ButtonA
              href={whatsappLink("Hello ARK Caterers! I'd like to share feedback about my event:")}
              target="_blank"
              rel="noopener noreferrer"
              variant="maroon"
              className="mt-6"
            >
              Share your feedback
            </ButtonA>
          </Reveal>
        )}
      </div>
    </section>
  );
}
