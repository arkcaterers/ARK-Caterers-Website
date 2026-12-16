import { MapPin } from "lucide-react";
import { site } from "@/lib/site";
import { ButtonLink } from "@/components/ui/Button";
import { Ornament } from "@/components/ui/Ornament";
import { Reveal } from "@/components/ui/Reveal";
import { FaqList } from "./FaqList";

export function AreasAndFaq() {
  return (
    <section className="bg-cream py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-16 px-5 lg:grid-cols-[1fr_1.4fr] lg:px-8">
        <Reveal>
          <p className="eyebrow text-gold-deep">Where we cater</p>
          <h2 className="mt-4 text-4xl text-maroon sm:text-5xl">Across Chennai & beyond</h2>
          <Ornament className="mt-5" />
          <p className="mt-6 leading-relaxed text-ember-soft">
            Our kitchen is in {site.city}, and we cater weddings, functions and offices across the city and nearby
            districts. Planning an event a little further away? Just ask.
          </p>
          <ul className="mt-8 flex flex-wrap gap-2.5">
            {site.serviceAreas.map((a) => (
              <li key={a} className="inline-flex items-center gap-1.5 rounded-full bg-ivory px-4 py-2 text-sm text-maroon ring-1 ring-gold/40">
                <MapPin className="h-3.5 w-3.5 text-gold-deep" aria-hidden />
                {a}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={120}>
          <p className="eyebrow text-gold-deep">Good to know</p>
          <h2 className="mb-8 mt-4 text-4xl text-maroon sm:text-5xl">Frequently asked</h2>
          <FaqList limit={5} />
          <ButtonLink href="/faq" variant="ghost" className="mt-6 px-0">
            See all questions →
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}
