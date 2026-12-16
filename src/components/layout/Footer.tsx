import Image from "next/image";
import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { nav, site, whatsappLink, defaultWhatsappMessage } from "@/lib/site";
import { services } from "@/data/content";
import { FacebookIcon, InstagramIcon, WhatsAppIcon, YoutubeIcon } from "@/components/ui/Icons";

export function Footer() {
  const socials = [
    { href: site.social.instagram, label: "Instagram", Icon: InstagramIcon },
    { href: site.social.facebook, label: "Facebook", Icon: FacebookIcon },
    { href: site.social.youtube, label: "YouTube", Icon: YoutubeIcon },
  ].filter((s) => s.href);

  return (
    <footer className="relative overflow-hidden bg-maroon-950 text-ivory/80">
      <div className="pattern-arch absolute inset-0 opacity-[0.07]" aria-hidden />
      <div className="relative mx-auto max-w-7xl px-5 pb-28 pt-20 lg:px-8 lg:pb-12">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr]">
          <div>
            <Image src="/brand/logo-gold.png" alt={`${site.name} logo`} width={170} height={180} className="h-auto w-40" />
            <p className="mt-6 max-w-xs text-sm leading-relaxed">
              Traditional South Indian catering from Chennai: banana-leaf feasts, Chettinad specialities and
              slow-cooked biryani for every celebration.
            </p>
            <div className="mt-6 flex gap-3">
              <a
                href={whatsappLink(defaultWhatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 text-gold transition hover:bg-gold hover:text-maroon-950"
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
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 text-gold transition hover:bg-gold hover:text-maroon-950"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h2 className="eyebrow text-gold">Explore</h2>
            <ul className="mt-5 space-y-2.5 text-sm">
              {nav.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="transition hover:text-gold">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="eyebrow text-gold">Services</h2>
            <ul className="mt-5 space-y-2.5 text-sm">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services#${s.slug}`} className="transition hover:text-gold">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="eyebrow text-gold">Get in touch</h2>
            <ul className="mt-5 space-y-4 text-sm">
              <li className="flex gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />
                <a href={site.phoneHref} className="hover:text-gold">{site.phone}</a>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />
                <a href={`mailto:${site.email}`} className="hover:text-gold">{site.email}</a>
              </li>
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />
                <span>{site.addressLine}</span>
              </li>
              <li className="flex gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />
                <span>{site.hours}</span>
              </li>
            </ul>
            <Link
              href="/contact"
              className="mt-7 inline-flex rounded-full bg-gold px-6 py-3 text-sm font-semibold text-maroon-950 transition hover:bg-gold-light"
            >
              Plan your event
            </Link>
          </div>
        </div>

        <div className="gold-rule mt-16 opacity-40" />
        <div className="mt-6 flex flex-col items-center justify-between gap-3 text-xs text-ivory/60 sm:flex-row">
          <p>© {site.name}. All rights reserved.</p>
          <p className="eyebrow text-[0.62rem] text-gold/80">{site.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
