import Image from "next/image";
import { Phone } from "lucide-react";
import { img } from "@/data/images";
import { site, whatsappLink, defaultWhatsappMessage } from "@/lib/site";
import { ButtonA, ButtonLink } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { Ornament } from "@/components/ui/Ornament";
import { Reveal } from "@/components/ui/Reveal";
import { Parallax } from "@/components/motion/Parallax";
import { Magnetic } from "@/components/motion/Magnetic";

export function CtaBand({ title = "Planning a celebration?", text }: { title?: string; text?: string }) {
  return (
    <section className="relative isolate overflow-hidden bg-maroon py-24 text-ivory lg:py-28">
      <Parallax offset={90} className="!absolute inset-0 -z-20">
        <Image src={img.buffetSpread.src + "&w=1920"} alt="" fill sizes="100vw" className="object-cover" />
      </Parallax>
      <div className="absolute inset-0 -z-10 bg-maroon/90" aria-hidden />
      <Reveal className="mx-auto max-w-3xl px-5 text-center">
        <p className="eyebrow text-gold">{site.tagline}</p>
        <h2 className="mt-4 text-4xl sm:text-5xl lg:text-6xl">{title}</h2>
        <Ornament className="mx-auto mt-6" />
        <p className="mx-auto mt-6 max-w-xl text-lg text-ivory/80">
          {text ??
            "Tell us your date, guest count and favourite dishes. We will send a menu and a clear quote, usually within a few hours."}
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Magnetic><ButtonLink href="/contact">Get a Free Quote</ButtonLink></Magnetic>
          <ButtonA href={whatsappLink(defaultWhatsappMessage)} target="_blank" rel="noopener noreferrer" variant="outline-light">
            <WhatsAppIcon className="h-4 w-4" /> WhatsApp us
          </ButtonA>
          <ButtonA href={site.phoneHref} variant="outline-light">
            <Phone className="h-4 w-4" aria-hidden /> {site.phone}
          </ButtonA>
        </div>
      </Reveal>
    </section>
  );
}
