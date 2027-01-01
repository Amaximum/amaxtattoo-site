import type { Metadata, Viewport } from "next";
import { getImageProps } from "next/image";
import { Geist } from "next/font/google";
import { Playfair_Display } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { AnalyticsConsent } from "@/components/analytics-consent";
import { BookingNavigation } from "@/components/booking-navigation";
import { SeasonalEffects } from "@/components/seasonal-effects";
import { siteConfig } from "@/content/site-content";
import { consentPromptScript } from "@/lib/analytics";
import { generateOrganizationSchema } from "@/lib/schema";

// Fonts are not preloaded: the hero photo is the LCP element, and fonts arriving during the
// first layout force a relayout that delays first paint. next/font fallbacks keep the swap small.
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
  preload: false,
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
  weight: "700",
  style: ["normal", "italic"],
  preload: false,
});

export const viewport: Viewport = { viewportFit: "cover" };

function studioIcon(width: number) {
  return getImageProps({ src: "/logotip.png", width, height: width * 0.75, alt: siteConfig.brand }).props.src;
}

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.domain),
  title: siteConfig.brand,
  description: siteConfig.description,
  icons: {
    icon: studioIcon(48),
    apple: studioIcon(128),
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const orgSchema = generateOrganizationSchema(siteConfig.domain, siteConfig.brand, siteConfig.telephone);

  return (
    <html lang="en-CA" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: consentPromptScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
      </head>
      <body className={`${geistSans.variable} ${playfair.variable} text-zinc-50 antialiased`}>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:rounded-lg focus:bg-violet-800 focus:p-4">
          Skip to content
        </a>
        <BookingNavigation>
          <SiteHeader />
          <AnalyticsConsent />
          {children}
          <SiteFooter />
        </BookingNavigation>
        <SeasonalEffects />
      </body>
    </html>
  );
}
