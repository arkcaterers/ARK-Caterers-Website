import type { Metadata, Viewport } from "next";
import { Cinzel, Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingActions } from "@/components/layout/FloatingActions";
import { BackToTop } from "@/components/layout/BackToTop";
import { site } from "@/lib/site";
import { MotionProvider } from "@/components/motion/MotionProvider";
import Image from "next/image";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  weight: ["500", "600"],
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
  themeColor: "#4A121C",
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
  servesCuisine: ["South Indian", "Chettinad", "Tamil", "Biryani"],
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
      className={`${cormorant.variable} ${jakarta.variable} ${cinzel.variable} antialiased`}
    >
      <head>
        {/* Show the logo intro once per browser session */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(sessionStorage.getItem("ark-intro")){document.documentElement.classList.add("intro-seen")}else{sessionStorage.setItem("ark-intro","1")}}catch(e){}`,
          }}
        />
      </head>
      <body className="min-h-dvh">
        <div className="intro" aria-hidden>
          <div className="intro-inner">
            <Image src="/brand/submark-gold.png" alt="" width={180} height={168} priority className="intro-logo h-auto w-36" />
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
        </MotionProvider>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
