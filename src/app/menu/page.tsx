import { CalendarCheck, Info, Leaf, Utensils } from "lucide-react";
import { MenuData } from "@/components/menu/MenuData";
import { MenuHero } from "@/components/menu/MenuHero";
import { MenuExperience } from "@/components/menu/MenuExperience";
import { MyMenuTray } from "@/components/menu/MyMenuTray";
import { CtaBand } from "@/components/home/CtaBand";
import { Reveal } from "@/components/ui/Reveal";
import { getSiteMenu } from "@/lib/liveMenu";
import { getSite, pageMetadata } from "@/lib/liveSite";

export const generateMetadata = () => pageMetadata("menuPage", "/menu");

const noteIcons = [Info, Utensils, Leaf, CalendarCheck];

export default async function MenuPage() {
  const menu = await getSiteMenu();
  const { menuPage: page } = await getSite();
  return (
    <MenuData menu={menu}>
      <MenuHero />
      <MenuExperience />

      <section aria-label="Good to know" className="border-t border-gold/30 bg-cream py-10 md:py-16">
        <p className="eyebrow mx-auto max-w-7xl px-5 text-[0.6rem] text-gold-deep lg:px-8">Good to know</p>
        <ul className="no-scrollbar mx-auto mt-4 flex max-w-7xl snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 pb-2 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible lg:grid-cols-4 lg:px-8">
          {page.notes.map(({ title, text }, i) => {
            const Icon = noteIcons[i % noteIcons.length];
            return (
            <li key={i} className="w-[78vw] max-w-[300px] shrink-0 snap-start md:w-auto md:max-w-none">
              <Reveal delay={i * 80} className="flex h-full gap-3.5 rounded-2xl bg-ivory p-4 ring-1 ring-gold/25 md:gap-4 md:bg-transparent md:p-0 md:ring-0">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-maroon text-gold md:h-12 md:w-12">
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <div>
                  <p className="font-display text-lg font-semibold leading-tight text-maroon md:text-xl">{title}</p>
                  <p className="mt-1 text-[0.82rem] leading-relaxed text-ember-soft md:text-sm">{text}</p>
                </div>
              </Reveal>
            </li>
            );
          })}
        </ul>
      </section>

      <CtaBand
        title={page.ctaTitle}
        text={page.ctaText}
      />
      <MyMenuTray />
    </MenuData>
  );
}
