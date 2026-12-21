import { ArrowRight, MapPin } from "lucide-react";
import Link from "next/link";
import { site } from "@/lib/site";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FaqList } from "./FaqList";

export function AreasAndFaq() {
  return (
    <section className="bg-ivory py-24 lg:py-36">
      <div className="mx-auto grid max-w-[1500px] gap-16 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <SectionHeading align="left" index="08" eyebrow="Where we cater" title="Across Chennai & beyond." />
          <Reveal delay={100}>
            <p className="mt-6 max-w-md leading-relaxed text-ember-soft">
              Our kitchen is in Avadi, {site.city}. We cater weddings, functions and offices across the city and nearby
              districts. Planning an event a little further away? Just ask.
            </p>
          </Reveal>
          <Stagger as="div" className="mt-8 flex flex-wrap gap-2" gap={0.05}>
            {site.serviceAreas.map((a) => (
              <StaggerItem key={a} as="span">
                <span className="inline-flex cursor-default items-center gap-1.5 rounded-full bg-sand/60 px-4 py-2.5 text-sm font-semibold text-maroon ring-1 ring-maroon/[0.07] transition duration-300 hover:-translate-y-0.5 hover:bg-maroon hover:text-ivory">
                  <MapPin className="h-3.5 w-3.5 text-gold-deep" aria-hidden />
                  {a}
                </span>
              </StaggerItem>
            ))}
          </Stagger>
        </div>

        <div className="lg:col-span-7 lg:pl-8">
          <Reveal>
            <p className="eyebrow inline-flex items-center gap-3 text-gold-deep">
              <span className="tabular-nums text-maroon/40">(09)</span>
              <span className="h-px w-8 bg-gold-deep" aria-hidden />
              Good to know
            </p>
            <h2 className="mb-10 mt-5 text-[2.6rem] leading-none tracking-[-0.03em] text-maroon sm:text-6xl">Frequently asked.</h2>
          </Reveal>
          <Reveal delay={100}>
            <FaqList limit={5} />
          </Reveal>
          <Link href="/faq" className="link-draw mt-8 inline-flex items-center gap-2 font-bold text-maroon">
            See all questions <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
