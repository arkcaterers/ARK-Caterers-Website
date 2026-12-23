import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { getSite, pageMetadata } from "@/lib/liveSite";
import { PageHero } from "@/components/layout/PageHero";
import { EnquiryForm } from "@/components/contact/EnquiryForm";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { Ornament } from "@/components/ui/Ornament";

export const generateMetadata = () => pageMetadata("contactPage", "/contact");

export default async function ContactPage() {
  const { contactPage: page, business: site, nav } = await getSite();
  const channels = [
    { Icon: Phone, label: "Call us", value: site.phone, href: site.phoneHref },
    { Icon: WhatsAppIcon, label: "WhatsApp", value: "Chat with us", href: site.whatsappHref, external: true },
    { Icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
    { Icon: MapPin, label: "Kitchen", value: site.address },
  ];
  return (
    <>
      <PageHero
        crumb={nav.find((n) => n.id === "/contact")?.label ?? "Contact"}
        eyebrow={page.eyebrow}
        title={page.title}
        intro={page.intro}
        image={page.photo}
      />

      <section className="py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[1fr_1.6fr] lg:px-8">
          <div>
            <p className="eyebrow text-gold-deep">{page.reachEyebrow}</p>
            <h2 className="mt-4 text-4xl text-maroon sm:text-5xl">{page.reachTitle}</h2>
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
          src={`https://www.google.com/maps?q=${encodeURIComponent(site.address)}&output=embed`}
          className="h-full w-full border-0 grayscale-[35%] sepia-[20%]"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>
    </>
  );
}
