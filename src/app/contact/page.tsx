import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { img } from "@/data/images";
import { defaultWhatsappMessage, site, whatsappLink } from "@/lib/site";
import { PageHero } from "@/components/layout/PageHero";
import { EnquiryForm } from "@/components/contact/EnquiryForm";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { Ornament } from "@/components/ui/Ornament";

export const metadata: Metadata = {
  title: "Contact & Get a Quote",
  description: `Plan your event with ${site.name}. Call ${site.phone}, WhatsApp us, or send an enquiry for a free catering quote in Chennai.`,
  alternates: { canonical: "/contact" },
};

const channels = [
  { Icon: Phone, label: "Call us", value: site.phone, href: site.phoneHref },
  { Icon: WhatsAppIcon, label: "WhatsApp", value: "Chat with us", href: whatsappLink(defaultWhatsappMessage), external: true },
  { Icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
  { Icon: MapPin, label: "Kitchen", value: site.addressLine },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        crumb="Contact"
        eyebrow="Plan your celebration"
        title="Get a Free Quote"
        intro="Tell us about your event. We will reply with a suggested menu and a clear quote, usually within a few hours."
        image={img.chafingDishes}
      />

      <section className="py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[1fr_1.6fr] lg:px-8">
          <div>
            <p className="eyebrow text-gold-deep">Reach us</p>
            <h2 className="mt-4 text-4xl text-maroon sm:text-5xl">We&apos;d love to cook for you</h2>
            <Ornament className="mt-5" />
            <ul className="mt-10 space-y-4">
              {channels.map(({ Icon, label, value, href, external }) => {
                const inner = (
                  <>
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-maroon text-gold">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span>
                      <span className="eyebrow block text-[0.62rem] text-gold-deep">{label}</span>
                      <span className="mt-0.5 block font-semibold text-maroon">{value}</span>
                    </span>
                  </>
                );
                return (
                  <li key={label}>
                    {href ? (
                      <a
                        href={href}
                        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        className="flex items-center gap-4 rounded-2xl bg-cream p-4 ring-1 ring-gold/30 transition hover:ring-maroon/40"
                      >
                        {inner}
                      </a>
                    ) : (
                      <div className="flex items-center gap-4 rounded-2xl bg-cream p-4 ring-1 ring-gold/30">{inner}</div>
                    )}
                  </li>
                );
              })}
            </ul>
            <p className="mt-6 flex items-center gap-2 text-sm text-ember-soft">
              <Clock className="h-4 w-4 text-gold-deep" aria-hidden /> {site.hours}
            </p>
          </div>

          <div id="enquiry" className="scroll-mt-28">
            <EnquiryForm />
          </div>
        </div>
      </section>

      <section aria-label="Map" className="h-[380px] w-full bg-ivory-deep">
        <iframe
          title={`Map of ${site.city}`}
          src={`https://www.google.com/maps?q=${encodeURIComponent(site.addressLine)}&output=embed`}
          className="h-full w-full border-0 grayscale-[35%] sepia-[20%]"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>
    </>
  );
}
