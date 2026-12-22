import type { Metadata } from "next";
import { CalendarCheck, Info, Leaf, Utensils } from "lucide-react";
import { MenuHero } from "@/components/menu/MenuHero";
import { SignatureStrip } from "@/components/menu/SignatureStrip";
import { MenuExplorer } from "@/components/menu/MenuExplorer";
import { MyMenuTray } from "@/components/menu/MyMenuTray";
import { CtaBand } from "@/components/home/CtaBand";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Catering Menu",
  description:
    "Explore the ARK Caterers menu: mutton and chicken firewood biryani, meat and seafood dishes, South Indian tiffin, banana-leaf meals, sweets and live counters. Build your own menu and get a quote.",
  alternates: { canonical: "/menu" },
};

const notes = [
  { Icon: Info, t: "Prices made for you", d: "Every quote depends on guest count, menu and service style." },
  { Icon: Utensils, t: "Mix & match freely", d: "Combine veg and non-veg dishes, or ask for a family recipe." },
  { Icon: Leaf, t: "Welcome drink", d: "Included with wedding menus: grape or mango juice." },
  { Icon: CalendarCheck, t: "Allergies & diets", d: "Tell us when you book and we will plan around them." },
];

export default function MenuPage() {
  return (
    <>
      <MenuHero />
      <SignatureStrip />
      <div className="pb-16 md:pb-24">
        <MenuExplorer />
      </div>

      <section aria-label="Good to know" className="border-t border-gold/30 bg-cream py-10 md:py-16">
        <p className="eyebrow mx-auto max-w-7xl px-5 text-[0.6rem] text-gold-deep lg:px-8">Good to know</p>
        <ul className="no-scrollbar mx-auto mt-4 flex max-w-7xl snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 pb-2 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible lg:grid-cols-4 lg:px-8">
          {notes.map(({ Icon, t, d }, i) => (
            <li key={t} className="w-[78vw] max-w-[300px] shrink-0 snap-start md:w-auto md:max-w-none">
              <Reveal delay={i * 80} className="flex h-full gap-3.5 rounded-2xl bg-ivory p-4 ring-1 ring-gold/25 md:gap-4 md:bg-transparent md:p-0 md:ring-0">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-maroon text-gold md:h-12 md:w-12">
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <div>
                  <p className="font-display text-lg font-semibold leading-tight text-maroon md:text-xl">{t}</p>
                  <p className="mt-1 text-[0.82rem] leading-relaxed text-ember-soft md:text-sm">{d}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <CtaBand
        title="Can't see a family favourite?"
        text="We cook many dishes on request. Tell us what you'd love to serve and we'll make it happen."
      />
      <MyMenuTray />
    </>
  );
}
