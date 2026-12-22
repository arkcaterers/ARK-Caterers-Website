import type { Metadata, Viewport } from "next";
import { Mulish, Playfair_Display } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingActions } from "@/components/layout/FloatingActions";
import { BackToTop } from "@/components/layout/BackToTop";
import { site } from "@/lib/site";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { Cursor } from "@/components/motion/Cursor";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import Image from "next/image";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});

const mulish = Mulish({
  variable: "--font-mulish",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Wedding & Event Caterers in Chennai`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: [
    "caterers in Chennai",
    "wedding catering Chennai",
    "South Indian catering",
    "banana leaf meals catering",
    "biryani catering Chennai",
    "firewood biryani Chennai",
    "non veg catering Chennai",
    "corporate catering Chennai",
    "veg catering Chennai",
    "ARK Caterers",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: site.name,
    title: `${site.name} | ${site.tagline}`,
    description: site.description,
  },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#4A121D",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FoodEstablishment",
  "@id": `${site.url}/#business`,
  name: site.name,
  slogan: site.tagline,
  description: site.description,
  url: site.url,
  telephone: site.phone,
  email: site.email,
  image: `${site.url}/opengraph-image.png`,
  logo: `${site.url}/brand/logo-maroon.png`,
  servesCuisine: ["Biryani", "South Indian", "Tamil"],
  address: {
    "@type": "PostalAddress",
    addressLocality: site.city,
    addressRegion: site.region,
    addressCountry: site.country,
  },
  areaServed: site.serviceAreas.map((a) => ({ "@type": "Place", name: a })),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-IN"
      suppressHydrationWarning
      className={`${playfair.variable} ${mulish.variable} antialiased`}
    >
      <head>
        {/* Logo intro once per session + apply the theme before first paint (no flash). Light is the default; dark only if the visitor chose it. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var d=document.documentElement;if(sessionStorage.getItem("ark-intro")){d.classList.add("intro-seen")}else{sessionStorage.setItem("ark-intro","1")}var t=localStorage.getItem("ark-theme");if(t!=="dark"){t="light"}if(t==="dark"){d.classList.add("dark")}d.style.colorScheme=t}catch(e){}`,
          }}
        />
      </head>
      <body className="min-h-dvh">
        <div className="intro" aria-hidden>
          <div className="intro-inner">
            <Image src="/brand/crest-gold.svg" alt="" width={180} height={168} priority className="intro-logo h-auto w-36" />
            <span className="intro-line" />
            <span className="intro-text eyebrow text-gold">{site.tagline}</span>
          </div>
        </div>
        <a
          href="#main"
          className="sr-only z-[100] rounded-full bg-gold px-4 py-2 font-semibold text-maroon focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <MotionProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <FloatingActions />
          <BackToTop />
          <Cursor />
          <SmoothScroll />
        </MotionProvider>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
