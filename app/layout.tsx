import type { Metadata, Viewport } from "next";
import { Libre_Bodoni, Outfit } from "next/font/google";
import { JsonLd } from "@/components/json-ld";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { CityDock } from "@/components/city-dock";
import { InquiryDialog } from "@/components/inquiry-dialog";
import { WhatsAppFloat } from "@/components/whatsapp-float";
import { photos } from "@/data/photos";
import { site } from "@/data/site";
import { getPlaces } from "@/lib/places";
import { organizationJson } from "@/lib/schema";
import "./globals.css";

const display = Libre_Bodoni({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-display",
});

const sans = Outfit({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans-ui",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Canton Butler",
    template: "%s · Canton Butler",
  },
  description: site.entitySentence,
  openGraph: {
    siteName: site.name,
    type: "website",
    locale: "en_US",
    images: [{ url: photos.hero.src, alt: photos.hero.alt }],
  },
  twitter: {
    card: "summary_large_image",
    images: [photos.hero.src],
  },
};

export const viewport: Viewport = {
  themeColor: "#0C1214",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              'if(location.protocol==="http:"&&/(^|\\.)cantonbutler\\.com$/.test(location.hostname)){location.replace("https://"+location.host+location.pathname+location.search+location.hash)}',
          }}
        />
      </head>
      <body className="bg-ivory font-sans text-ink-soft antialiased">
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-paper focus:px-3 focus:py-2"
        >
          Skip to content
        </a>
        <JsonLd data={organizationJson()} />
        <SiteHeader />
        <main id="content" className="below-header text-[18px] leading-[1.65]">
          {children}
        </main>
        <SiteFooter />
        <CityDock publishedSlugs={getPlaces().map((place) => place.slug)} />
        <WhatsAppFloat />
        <InquiryDialog />
      </body>
    </html>
  );
}
