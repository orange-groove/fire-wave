import type { Metadata } from "next";
import { Geist, Geist_Mono, Orbitron } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";
import Nav from "../components/Nav";
import Script from "next/script";
import { toAbsoluteCdnSrc } from "../lib/cloudflareImages";

// Optimized font loading - only load weights actually used
const orbitron = Orbitron({
  variable: "--font-orbitron",
  subsets: ["latin"],
  weight: ["500"], // Only medium weight used for logo
  display: "swap",
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const baseUrl = "https://www.firewavesound.com";
const ogImage = toAbsoluteCdnSrc("/og-board.jpg", baseUrl);
const logoImage = toAbsoluteCdnSrc("/logo.png", baseUrl);

export const metadata: Metadata = {
  title: "Fire Wave Sound | Savannah Recording Studio & Live Sound (Richmond Hill, GA)",
  description: "Independent recording studio in Richmond Hill serving Savannah & Coastal Georgia. Affordable production packages, live drum tracking, mixing, mastering, and live sound.",
  keywords: ["Savannah recording studio", "Richmond Hill GA", "live sound", "mixing", "mastering", "drum tracking", "Coastal Georgia", "audio production", "bands"],
  authors: [{ name: "Fire Wave Sound" }],
  creator: "Fire Wave Sound",
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-48x48.png', sizes: '48x48', type: 'image/png' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
  openGraph: {
    title: "Fire Wave Sound | Savannah Recording Studio & Live Sound",
    description: "Independent recording studio in Richmond Hill serving Savannah & Coastal Georgia. Affordable production packages, live drum tracking, mixing, mastering, and live sound.",
    url: baseUrl,
    siteName: "Fire Wave Sound",
    images: [
      {
        url: ogImage,
        width: 1200,
        height: 630,
        alt: 'Fire Wave Sound - Mixing console at Fire Wave Studio',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Fire Wave Sound | Savannah Recording Studio & Live Sound",
    description: "Independent recording studio in Richmond Hill serving Savannah & Coastal Georgia. Affordable production packages, live drum tracking, mixing, mastering, and live sound.",
    images: [ogImage],
    creator: '@firewavestudio',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: baseUrl,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* Favicons (Google prefers a square >= 48px) */}
        <link rel="icon" href="/favicon-48x48.png" type="image/png" sizes="48x48" />
        <link rel="icon" href="/favicon-32x32.png" type="image/png" sizes="32x32" />
        <link rel="icon" href="/favicon-16x16.png" type="image/png" sizes="16x16" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        {/* Google Analytics - deferred to lazyOnload to not block LCP */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-LBR84B2YMN"
          strategy="lazyOnload"
        />
        <Script id="google-analytics" strategy="lazyOnload">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-LBR84B2YMN');
          `}
        </Script>
        <Script
          id="structured-data"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": ["LocalBusiness", "MusicRecordingStudio"],
              "@id": baseUrl,
              "name": "Fire Wave Sound",
              "alternateName": "Fire Wave Sound",
              "description": "Independent recording studio in Richmond Hill, GA serving Savannah and Coastal Georgia. Recording packages, live drum tracking, mixing, mastering, and live sound.",
              "url": baseUrl,
              "logo": logoImage,
              "image": ogImage,
              "telephone": "",
              "email": "info@firewavesound.com",
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "Richmond Hill",
                "addressRegion": "GA",
                "postalCode": "31324",
                "addressCountry": "US"
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": 31.9382,
                "longitude": -81.3054
              },
              "areaServed": [
                {"@type": "City", "name": "Savannah", "addressRegion": "GA"},
                {"@type": "City", "name": "Richmond Hill", "addressRegion": "GA"},
                {"@type": "City", "name": "Pooler", "addressRegion": "GA"},
                {"@type": "City", "name": "Hinesville", "addressRegion": "GA"},
                "Coastal Georgia"
              ],
              "priceRange": "$$",
              "openingHours": "Mo-Su",
              "sameAs": [
                "https://www.instagram.com/firewavestudio912/",
                "https://www.facebook.com/profile.php?id=61578999137660"
              ],
              "hasOfferCatalog": {
                "@type": "OfferCatalog",
                "name": "Recording Studio Services",
                "itemListElement": [
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Service",
                      "name": "Live Drum Tracking",
                      "description": "Dedicated tracking room for live drums and full band recording"
                    }
                  },
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Service",
                      "name": "Mixing & Mastering",
                      "description": "Mixing and mastering for streaming and release"
                    }
                  },
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Service",
                      "name": "Live Sound Production",
                      "description": "Live audio for concerts, festivals, and events in Savannah and Coastal Georgia"
                    }
                  }
                ]
              },
              "aggregateRating": {
                "@type": "AggregateRating",
                "ratingValue": "5",
                "reviewCount": "10"
              }
            })
          }}
        />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} ${orbitron.variable}`}>
        <Providers>
          <Nav />
          {children}
        </Providers>
      </body>
    </html>
  );
}
