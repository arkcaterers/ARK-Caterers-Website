import { VelocityMarquee } from "@/components/motion/Marquee";

const items = [
  "Weddings",
  "Receptions",
  "Birthdays",
  "Gruhapravesam",
  "Seemantham",
  "Corporate Events",
  "Daily Office Meals",
  "Biryani Orders",
  "Festivals",
  "All Occasions",
];

/** Occasions ribbon — drifts on its own, speeds up and reverses with your scroll. */
export function OccasionsMarquee() {
  return (
    <div className="border-y border-gold/30 bg-maroon-950 py-5" aria-label={`Occasions we cater: ${items.join(", ")}`}>
      <VelocityMarquee>
        {items.map((t) => (
          <span key={t} className="flex items-center gap-10 pr-10" aria-hidden>
            <span className="whitespace-nowrap font-display text-2xl italic text-ivory/90 sm:text-3xl">{t}</span>
            <span className="h-2 w-2 rotate-45 bg-gold" />
          </span>
        ))}
      </VelocityMarquee>
    </div>
  );
}
