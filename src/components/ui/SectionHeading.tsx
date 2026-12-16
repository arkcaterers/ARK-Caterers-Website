import { Ornament } from "./Ornament";
import { Reveal } from "./Reveal";

type Props = {
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  align?: "center" | "left";
  dark?: boolean;
  className?: string;
};

export function SectionHeading({ eyebrow, title, intro, align = "center", dark = false, className = "" }: Props) {
  const center = align === "center";
  return (
    <Reveal className={`${center ? "mx-auto text-center" : ""} max-w-3xl ${className}`}>
      <p className={`eyebrow ${dark ? "text-gold" : "text-gold-deep"}`}>{eyebrow}</p>
      <h2
        className={`mt-4 text-4xl sm:text-5xl lg:text-[3.4rem] ${dark ? "text-ivory" : "text-maroon"}`}
      >
        {title}
      </h2>
      <Ornament className={`mt-5 ${center ? "mx-auto" : ""}`} />
      {intro ? (
        <p className={`mt-5 text-base leading-relaxed sm:text-lg ${dark ? "text-ivory/80" : "text-ember-soft"}`}>
          {intro}
        </p>
      ) : null}
    </Reveal>
  );
}
