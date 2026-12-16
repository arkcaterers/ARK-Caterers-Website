import type { Metadata } from "next";
import { CalendarCheck, Info, Leaf, Utensils } from "lucide-react";
import { MenuHero } from "@/components/menu/MenuHero";
import { Collections } from "@/components/menu/Collections";
import { SignatureStrip } from "@/components/menu/SignatureStrip";
import { MenuExplorer } from "@/components/menu/MenuExplorer";
import { MyMenuTray } from "@/components/menu/MyMenuTray";
import { CtaBand } from "@/components/home/CtaBand";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Catering Menu",
  description:
    "Explore the ARK Caterers menu: mutton and chicken biryani, Chettinad specialities, seafood, South Indian tiffin, banana-leaf meals, sweets and live counters. Build your own menu and get a quote.",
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
      <Collections />
      <SignatureStrip />
      <div className="pb-24">
        <MenuExplorer />
      </div>

      <section className="border-t border-gold/30 bg-cream py-16">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
          {notes.map(({ Icon, t, d }, i) => (
            <Reveal key={t} delay={i * 80} className="flex gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-maroon text-gold">
                <Icon className="h-5 w-5" aria-hidden />
              </span>
              <div>
                <p className="font-display text-xl font-semibold text-maroon">{t}</p>
                <p className="mt-1 text-sm leading-relaxed text-ember-soft">{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBand
        title="Can't see a family favourite?"
        text="We cook many dishes on request. Tell us what you'd love to serve and we'll make it happen."
      />
      <MyMenuTray />
    </>
  );
}
