import type { Metadata, Viewport } from "next";
import { Mulish, Playfair_Display } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingActions } from "@/components/layout/FloatingActions";
import { BackToTop } from "@/components/layout/BackToTop";
import { SiteProvider } from "@/components/SiteProvider";
import { Visits } from "@/components/Visits";
import { SITE_URL, colorCss, safeJson, type SiteContent } from "@/lib/content";
import { getSite } from "@/lib/liveSite";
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

export async function generateMetadata(): Promise<Metadata> {
  const { business: site, seo } = await getSite();
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: `${site.name} | ${seo.title}`, template: `%s | ${site.name}` },
    description: seo.description,
    keywords: seo.keywords,
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: site.name,
      title: `${site.name} | ${site.tagline}`,
      description: seo.description,
    },
    twitter: { card: "summary_large_image" },
    alternates: { canonical: "/" },
  };
}

export async function generateViewport(): Promise<Viewport> {
  return { themeColor: (await getSite()).colors.maroon };
}

/** Business details for Google. */
const businessJson = ({ business: site, seo }: SiteContent) => ({
  "@context": "https://schema.org",
  "@type": "FoodEstablishment",
  "@id": `${SITE_URL}/#business`,
  name: site.name,
  slogan: site.tagline,
  description: seo.description,
  url: SITE_URL,
  telephone: site.phone,
  email: site.email,
  image: `${SITE_URL}/opengraph-image.png`,
  logo: `${SITE_URL}/brand/logo-black.png`,
  servesCuisine: ["Biryani", "South Indian", "Tamil"],
  address: {
    "@type": "PostalAddress",
    addressLocality: site.city,
    addressRegion: site.region,
    addressCountry: "IN",
  },
  areaServed: site.areas.map((a) => ({ "@type": "Place", name: a })),
});

/** The announcement line makes the header taller; sticky bars sit below it. */
const noticeCss =
  ':root{--header-offset:6.9rem}@media(min-width:1024px){:root{--header-offset:7.7rem}}html[data-header="hidden"]{--header-offset:0px}';

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const content = await getSite();
  const { announcement: notice } = content;
  const css = colorCss(content.colors) + (notice.show && notice.text ? noticeCss : "");
  return (
    <html
      lang="en-IN"
      suppressHydrationWarning
      className={`${playfair.variable} ${mulish.variable} dark antialiased`}
    >
      <head>
        {/* Logo intro once per session + apply the theme before first paint (no flash). Black & Gold in dark mode is the default; anything else only if the visitor chose it. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var d=document.documentElement;if(sessionStorage.getItem("ark-intro")){d.classList.add("intro-seen")}else{sessionStorage.setItem("ark-intro","1")}var t=localStorage.getItem("ark-theme-v2")==="light"?"light":"dark";d.classList.toggle("dark",t==="dark");d.style.colorScheme=t;if(localStorage.getItem("ark-palette")==="maroon"){d.dataset.palette="maroon"}}catch(e){}`,
          }}
        />
        {css ? <style dangerouslySetInnerHTML={{ __html: css }} /> : null}
      </head>
      <body className="min-h-dvh">
        <div className="intro" aria-hidden>
          <div className="intro-inner">
            <Image src="/brand/crest-gold.svg" alt="" width={180} height={168} priority className="intro-logo h-auto w-36" />
            <span className="intro-line" />
            <span className="intro-text eyebrow text-gold">{content.business.tagline}</span>
          </div>
        </div>
        <a
          href="#main"
          className="sr-only z-[100] rounded-full bg-gold px-4 py-2 font-semibold text-maroon focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <SiteProvider site={content}>
        <MotionProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <FloatingActions />
          <BackToTop />
          <Cursor />
          <SmoothScroll />
          <Visits />
        </MotionProvider>
        </SiteProvider>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJson(businessJson(content)) }} />
      </body>
    </html>
  );
}
