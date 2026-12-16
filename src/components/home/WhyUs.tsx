import { BadgeCheck, ChefHat, Clock3, FileText, ShieldCheck, Sparkles } from "lucide-react";
import { promises } from "@/data/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const icons = [ChefHat, Sparkles, ShieldCheck, Clock3, BadgeCheck, FileText];

export function WhyUs() {
  return (
    <section className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="The ARK promise"
          title="Why families trust us with their celebrations"
        />
        <div className="mt-16 grid gap-px overflow-hidden rounded-3xl bg-gold/30 ring-1 ring-gold/30 sm:grid-cols-2 lg:grid-cols-3">
          {promises.map((p, i) => {
            const Icon = icons[i % icons.length];
            return (
              <Reveal key={p.title} delay={(i % 3) * 80} className="group relative overflow-hidden bg-ivory p-8 transition-colors duration-500 hover:bg-cream lg:p-10">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-maroon text-gold transition duration-500 group-hover:-rotate-12 group-hover:scale-110 group-hover:bg-burgundy">
                  <Icon className="h-6 w-6" aria-hidden />
                </span>
                <span className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100" aria-hidden />
                <h3 className="mt-6 text-2xl text-maroon">{p.title}</h3>
                <p className="mt-3 leading-relaxed text-ember-soft">{p.text}</p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
