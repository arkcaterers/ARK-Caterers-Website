import { Reveal } from "./Reveal";
import { SplitWords } from "@/components/motion/SplitWords";

type Props = {
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  align?: "center" | "left";
  dark?: boolean;
  className?: string;
  /** optional index shown before the eyebrow, e.g. "02" */
  index?: string;
};

/** Editorial section heading: numbered eyebrow, big serif title that rises word by word. */
export function SectionHeading({ eyebrow, title, intro, align = "center", dark = false, className = "", index }: Props) {
  const center = align === "center";
  return (
    <div className={`${center ? "mx-auto text-center" : ""} max-w-3xl ${className}`}>
      <Reveal>
        <p
          className={`eyebrow inline-flex items-center gap-3 ${dark ? "text-gold" : "text-gold-deep"} ${center ? "justify-center" : ""}`}
        >
          {index ? <span className={`tabular-nums ${dark ? "text-ivory/50" : "text-maroon/40"}`}>({index})</span> : null}
          <span className={`h-px w-8 ${dark ? "bg-gold" : "bg-gold-deep"}`} aria-hidden />
          {eyebrow}
        </p>
      </Reveal>
      <h2
        className={`mt-5 text-[2.6rem] leading-[1] tracking-[-0.03em] sm:text-6xl lg:text-[4.4rem] ${dark ? "text-ivory" : "text-maroon"}`}
      >
        {typeof title === "string" ? <SplitWords text={title} trigger="view" stagger={0.05} /> : title}
      </h2>
      {intro ? (
        <Reveal delay={150}>
          <p className={`mt-6 text-base leading-relaxed sm:text-lg ${dark ? "text-ivory/75" : "text-ember-soft"} ${center ? "mx-auto max-w-xl" : "max-w-xl"}`}>
            {intro}
          </p>
        </Reveal>
      ) : null}
    </div>
  );
}
