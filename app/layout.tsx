import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import { business } from "@/data/business";
import { getRestaurantJsonLd } from "@/lib/seo/structured-data";
import { hasLogoImage } from "@/lib/utils/logo";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { StickyMobileCta } from "@/components/layout/StickyMobileCta";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  axes: ["opsz", "SOFT", "WONK"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(business.seo.siteUrl),
  title: {
    template: business.seo.titleTemplate,
    default: business.seo.defaultTitle,
  },
  description: business.seo.description,
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: business.seo.defaultTitle,
    description: business.seo.description,
    siteName: business.name,
    locale: "en_AU",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: business.seo.defaultTitle,
    description: business.seo.description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = getRestaurantJsonLd();

  return (
    <html lang="en-AU" className={`${fraunces.variable} ${inter.variable}`}>
      <body className="flex min-h-screen flex-col bg-cream text-charcoal antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-chilli focus:px-4 focus:py-2 focus:text-cream"
        >
          Skip to main content
        </a>
        <AnnouncementBar />
        <Header hasLogoImage={hasLogoImage()} />
        <main id="main-content" className="flex-1 pb-24 lg:pb-0">
          {children}
        </main>
        <Footer />
        <StickyMobileCta />
      </body>
    </html>
  );
}
