import Link from "next/link";
import { Phone } from "lucide-react";
import { defaultWhatsappMessage, site, whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "@/components/ui/Icons";

/** Floating WhatsApp button (desktop) and sticky action bar (mobile). */
export function FloatingActions() {
  const wa = whatsappLink(defaultWhatsappMessage);
  return (
    <>
      <a
        href={wa}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="group fixed bottom-6 right-6 z-40 hidden animate-fade-up items-center gap-3 rounded-full bg-[#1f9d55] [animation-delay:1.8s] py-3 pl-3 pr-5 text-white shadow-[0_16px_40px_-12px_rgba(0,0,0,.45)] transition hover:-translate-y-0.5 lg:flex"
      >
        <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-white/15">
          <span className="absolute inset-0 animate-ping rounded-full bg-white/20" aria-hidden />
          <WhatsAppIcon className="h-6 w-6" />
        </span>
        <span className="text-sm font-semibold">Chat on WhatsApp</span>
      </a>

      <div className="fixed inset-x-0 bottom-0 z-40 grid animate-fade-up grid-cols-3 [animation-delay:1.2s] border-t border-gold/30 bg-maroon/97 pb-[env(safe-area-inset-bottom)] text-ivory backdrop-blur lg:hidden">
        <a href={site.phoneHref} className="flex flex-col items-center gap-1 py-2.5 text-[0.7rem] font-semibold">
          <Phone className="h-5 w-5 text-gold" aria-hidden />
          Call
        </a>
        <a
          href={wa}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center gap-1 py-2.5 text-[0.7rem] font-semibold"
        >
          <WhatsAppIcon className="h-5 w-5 text-[#4ade80]" />
          WhatsApp
        </a>
        <Link href="/contact" className="flex flex-col items-center justify-center bg-gold text-[0.8rem] font-bold text-maroon-950">
          Get a Quote
        </Link>
      </div>
    </>
  );
}
