import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/data/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Tilt } from "@/components/motion/Tilt";

export function ServicesGrid() {
  return (
    <section className="relative bg-cream py-24 lg:py-32">
      <div className="pattern-arch absolute inset-0 opacity-[0.12]" aria-hidden />
      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="What we do"
          title="Catering for every occasion"
          intro="From the wedding muhurtham to a Monday office lunch, we bring the same care to every plate."
        />
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.slug} delay={(i % 3) * 90} className="h-full">
              <Tilt className="h-full rounded-3xl">
              <Link
                href={`/services#${s.slug}`}
                className="group relative flex h-full flex-col overflow-hidden rounded-3xl bg-ivory shadow-[0_20px_50px_-30px_rgba(74,18,28,.5)] ring-1 ring-gold/25 transition duration-500 hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-28px_rgba(74,18,28,.6)]"
              >
                <div className="relative aspect-[16/11] overflow-hidden">
                  <Image
                    src={s.image.src + "&w=900"}
                    alt={s.image.alt}
                    fill
                    sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-maroon/70 via-transparent" aria-hidden />
                  <span className="eyebrow absolute bottom-4 left-5 text-[0.65rem] text-gold-light">
                    0{i + 1}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <h3 className="text-[1.75rem] text-maroon">{s.title}</h3>
                  <p className="mt-3 flex-1 leading-relaxed text-ember-soft">{s.short}</p>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-burgundy">
                    Learn more
                    <ArrowUpRight className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                  </span>
                </div>
              </Link>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
