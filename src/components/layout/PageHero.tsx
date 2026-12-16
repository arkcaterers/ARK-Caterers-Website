import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Ornament } from "@/components/ui/Ornament";
import { Parallax } from "@/components/motion/Parallax";
import { SplitWords } from "@/components/motion/SplitWords";

type Props = {
  eyebrow: string;
  title: string;
  intro?: string;
  image: { src: string; alt: string };
  crumb: string;
};

export function PageHero({ eyebrow, title, intro, image, crumb }: Props) {
  return (
    <section className="relative isolate overflow-hidden bg-maroon pb-20 pt-40 text-ivory lg:pb-28 lg:pt-48">
      <Parallax offset={80} className="!absolute inset-0 -z-20">
        <Image src={image.src + "&w=1920"} alt="" fill priority sizes="100vw" className="animate-slow-zoom object-cover" />
      </Parallax>
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-maroon-950/85 via-maroon/80 to-maroon/95" aria-hidden />
      <div className="pattern-arch absolute inset-0 -z-10 opacity-[0.06]" aria-hidden />
      <div className="mx-auto max-w-4xl px-5 text-center">
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center justify-center gap-1.5 text-xs text-ivory/70">
          <Link href="/" className="hover:text-gold">Home</Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden />
          <span aria-current="page" className="text-gold">{crumb}</span>
        </nav>
        <p className="eyebrow animate-fade-up text-gold">{eyebrow}</p>
        <h1 className="mt-4 text-5xl sm:text-6xl lg:text-7xl">
          <SplitWords text={title} delay={0.15} />
        </h1>
        <Ornament className="mx-auto mt-6 animate-fade-up [animation-delay:200ms]" />
        {intro ? (
          <p className="mx-auto mt-6 max-w-2xl animate-fade-up text-base leading-relaxed text-ivory/85 [animation-delay:260ms] sm:text-lg">
            {intro}
          </p>
        ) : null}
      </div>
    </section>
  );
}
