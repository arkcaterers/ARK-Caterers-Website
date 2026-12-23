import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { getSite } from "@/lib/liveSite";
import { Rich } from "@/components/ui/Rich";
import { FacebookIcon, InstagramIcon, WhatsAppIcon, YoutubeIcon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";

export async function Footer() {
  const { business: site, nav: allNav, services, footer } = await getSite();
  const nav = allNav.filter((n) => n.show);
  const socials = [
    { href: site.instagram, label: "Instagram", Icon: InstagramIcon },
    { href: site.facebook, label: "Facebook", Icon: FacebookIcon },
    { href: site.youtube, label: "YouTube", Icon: YoutubeIcon },
  ].filter((s) => s.href);

  return (
    <footer className="relative overflow-hidden bg-maroon-950 text-ivory/75">
      <div className="relative mx-auto max-w-[1500px] px-5 pt-20 sm:px-8 lg:pt-28">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Image src="/brand/crest-gold.svg" alt={`${site.name} crest`} width={150} height={140} className="h-auto w-32" />
            <p className="mt-6 max-w-xs font-display text-2xl leading-snug text-ivory">
              <Rich text={footer.line} em="text-gold" />
            </p>
            <div className="mt-6 flex gap-2.5">
              <a
                href={site.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/30 text-gold transition duration-300 hover:-translate-y-0.5 hover:bg-gold hover:text-maroon-950"
              >
                <WhatsAppIcon />
              </a>
              {socials.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/30 text-gold transition duration-300 hover:-translate-y-0.5 hover:bg-gold hover:text-maroon-950"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-10 lg:col-span-5">
            <div>
              <h2 className="font-sans text-[0.65rem] font-extrabold uppercase tracking-[0.26em] text-gold">Explore</h2>
              <ul className="mt-5 space-y-2.5 text-sm">
                {nav.map((n) => (
                  <li key={n.id}>
                    <Link href={n.id} className="link-draw transition hover:text-ivory">
                      {n.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="font-sans text-[0.65rem] font-extrabold uppercase tracking-[0.26em] text-gold">Services</h2>
              <ul className="mt-5 space-y-2.5 text-sm">
                {services.map((s) => (
                  <li key={s.id}>
                    <Link href={`/services#${s.id}`} className="link-draw transition hover:text-ivory">
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-3">
            <h2 className="font-sans text-[0.65rem] font-extrabold uppercase tracking-[0.26em] text-gold">Get in touch</h2>
            <ul className="mt-5 space-y-4 text-sm">
              <li className="flex gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />
                <a href={site.phoneHref} className="link-draw hover:text-ivory">{site.phone}</a>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />
                <a href={`mailto:${site.email}`} className="link-draw hover:text-ivory">{site.email}</a>
              </li>
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />
                <span>{site.address}</span>
              </li>
              <li className="flex gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />
                <span>{site.hours}</span>
              </li>
            </ul>
            <Link
              href="/contact"
              className="group mt-7 inline-flex items-center gap-2 rounded-full bg-gold py-1.5 pl-5 pr-1.5 text-sm font-bold text-maroon-950 transition hover:bg-gold-light"
            >
              {footer.button}
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-maroon-950 text-gold transition-transform duration-500 group-hover:rotate-45">
                <ArrowUpRight className="h-4 w-4" aria-hidden />
              </span>
            </Link>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-3 border-t border-ivory/10 pt-6 text-xs text-ivory/50 sm:flex-row">
          <p>© {site.name}. All rights reserved.</p>
          <p className="text-[0.62rem] font-extrabold uppercase tracking-[0.26em] text-gold/80">{site.tagline}</p>
        </div>

        {/* Giant wordmark that rises into view */}
        <Reveal variant="up" className="pb-28 lg:pb-4">
          <p
            aria-hidden
            className="select-none whitespace-nowrap pt-6 text-center font-display text-[17.5vw] font-semibold leading-[0.8] tracking-[-0.05em] footer-wordmark xl:text-[15.5rem]"
          >
            {site.name}
          </p>
        </Reveal>
      </div>
    </footer>
  );
}
