/**
 * Central business details. Edit this file to update contact info,
 * social links and service areas everywhere on the site.
 */
export const site = {
  name: "ARK Caterers",
  legalName: "ARK Caterers",
  tagline: "You Celebrate, We Take Care",
  motto: "Tradition served with heart.",
  seal: "A Royal Kitchen",
  description:
    "ARK Caterers is a Chennai catering kitchen for weddings, birthdays, corporate events and daily meals: firewood biryani cooked our own style, mutton, chicken and seafood dishes, banana-leaf feasts and live counters. Vegetarian menus on request.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://arkcaterers.com",

  phone: "+91 8825 742 506",
  phoneHref: "tel:+918825742506",
  /** WhatsApp number in international format, digits only */
  whatsapp: "918825742506",
  email: "contact@arkcaterers.com",

  city: "Chennai",
  region: "Tamil Nadu",
  country: "IN",
  /** Shown on the contact page. Add a street address when you have one. */
  addressLine: "Chennai, Tamil Nadu",
  hours: "Every day, 8:00 AM – 9:00 PM",

  serviceAreas: [
    "Chennai City",
    "Tambaram",
    "Velachery",
    "OMR & ECR",
    "Anna Nagar",
    "Porur",
    "Avadi",
    "Chengalpattu",
    "Kanchipuram",
    "Tiruvallur",
  ],

  /** Leave a value empty ("") to hide that icon. */
  social: {
    instagram: "https://www.instagram.com/ark_caterers/",
    facebook: "",
    youtube: "",
  },
} as const;

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${site.whatsapp}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const defaultWhatsappMessage =
  "Hello ARK Caterers! I'd like to enquire about catering for my event.";

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/menu", label: "Menu" },
  { href: "/gallery", label: "Gallery" },
  { href: "/reviews", label: "Reviews" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
] as const;
