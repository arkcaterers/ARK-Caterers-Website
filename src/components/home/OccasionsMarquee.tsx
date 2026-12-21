import { VelocityMarquee } from "@/components/motion/Marquee";

const items = [
  "Weddings",
  "Receptions",
  "Birthdays",
  "Gruhapravesam",
  "Seemantham",
  "Corporate Events",
  "Daily Office Meals",
  "Biriyani Orders",
  "Festivals",
];

const promises = [
  "Fresh banana leaf",
  "Hair nets",
  "Gloved hands",
  "Sealed water",
  "Cooked on the day",
  "Served at your table",
];

/** Two crossed ribbons that drift on their own and speed up / reverse with your scroll. */
export function OccasionsMarquee() {
  return (
    <section
      className="relative z-10 overflow-hidden bg-ivory py-10 sm:py-14"
      aria-label={`Occasions we cater: ${items.join(", ")}`}
    >
      {/* back ribbon: gold, small caps */}
      <div className="absolute inset-x-[-5%] top-1/2 -translate-y-1/2 rotate-[2.5deg] bg-gold py-3 text-maroon-950 shadow-[0_10px_30px_-18px_rgba(74,18,29,.6)]">
        <VelocityMarquee baseVelocity={1.6}>
          {promises.map((t) => (
            <span key={t} className="flex items-center gap-6 pr-6" aria-hidden>
              <span className="whitespace-nowrap text-xs font-extrabold uppercase tracking-[0.3em]">{t}</span>
              <span className="text-[0.6rem]">✦</span>
            </span>
          ))}
        </VelocityMarquee>
      </div>
      {/* front ribbon: maroon, big italic serif */}
      <div className="relative -mx-[5%] -rotate-[2deg] bg-maroon py-4 text-ivory shadow-[0_24px_50px_-24px_rgba(43,10,17,.9)] sm:py-5">
        <VelocityMarquee>
          {items.map((t, i) => (
            <span key={t} className="flex items-center gap-8 pr-8" aria-hidden>
              <span
                className={`whitespace-nowrap font-display text-3xl sm:text-5xl ${i % 2 ? "text-outline text-gold-light" : "italic"}`}
              >
                {t}
              </span>
              <span className="h-2 w-2 rotate-45 bg-gold" />
            </span>
          ))}
        </VelocityMarquee>
      </div>
    </section>
  );
}
