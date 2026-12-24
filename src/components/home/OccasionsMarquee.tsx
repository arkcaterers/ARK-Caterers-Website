import { VelocityMarquee } from "@/components/motion/Marquee";
import { getSite } from "@/lib/liveSite";

/** Two crossed ribbons that drift on their own and speed up / reverse with your scroll. */
export async function OccasionsMarquee() {
  const { occasions: items, promises } = (await getSite()).ribbons;
  return (
    <section
      className="relative z-10 overflow-x-clip bg-ivory pb-20 pt-10 sm:py-14"
      aria-label={`Occasions we cater: ${items.join(", ")}`}
    >
      {/* back ribbon: gold, small caps. On phones it sits lower and steeper, or the front one would cover it */}
      <div className="absolute inset-x-[-5%] top-[calc(50%+2.1rem)] -translate-y-1/2 rotate-[4deg] sm:top-1/2 sm:rotate-[2.5deg] bg-gold py-3 text-maroon-950 shadow-[0_10px_30px_-18px_rgba(12,11,10,.6)]">
        <VelocityMarquee baseVelocity={1.6}>
          {promises.map((t, i) => (
            <span key={i} className="flex items-center gap-6 pr-6" aria-hidden>
              <span className="whitespace-nowrap text-xs font-extrabold uppercase tracking-[0.3em]">{t}</span>
              <span className="text-[0.6rem]">✦</span>
            </span>
          ))}
        </VelocityMarquee>
      </div>
      {/* front ribbon: main colour, big italic serif */}
      <div className="relative -mx-[5%] -rotate-[4deg] bg-maroon py-3 text-ivory shadow-[0_24px_40px_-26px_rgba(0,0,0,.8)] sm:-rotate-[2deg] sm:py-2.5">
        <VelocityMarquee>
          {items.map((t, i) => (
            <span key={i} className="flex items-center gap-8 pr-8" aria-hidden>
              <span
                className={`whitespace-nowrap font-display text-3xl leading-[1.4] sm:text-5xl sm:leading-[1.4] ${i % 2 ? "text-outline text-gold-light" : "italic"}`}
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
