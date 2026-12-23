import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Playwrite_AU_QLD, Oswald, Noto_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/v2/Header";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Footer from "@/components/v2/Footer";
import WhatsAppButton from "@/components/v2/WhatsAppButton";
import ScrollToTop from "@/components/v2/ScrollToTop";
import JsonLd from "@/components/seo/JsonLd";
import Analytics from "@/components/analytics/Analytics";
import RouteTracker from "@/components/analytics/RouteTracker";
import CookieConsent from "@/components/v2/CookieConsent";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  preload: true,
});

const playwriteAuQld = Playwrite_AU_QLD({
  variable: "--font-decorative",
  weight: ["400"],
  display: "swap",
});

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
  preload: true,
});

const notoSans = Noto_Sans({
  variable: "--font-noto-sans",
  subsets: ["latin", "devanagari"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  preload: true,
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.epathshalaonline.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "ePathshala Online | India's Recognized Online School",
    template: "%s | ePathshala Online School",
  },
  description:
    "ePathshala Online is India's recognized online CBSE school providing high-quality education with experienced faculty, AI/Robotics, Sports, Art & Dance programs for Grades 1-12.",
  keywords: [
    "Online School India",
    "CBSE alternative",
    "CBSE online school",
    "online school for kids India",
    "ePathshala Online",
    "recognized online school",
    "AI Robotics school",
    "online sports academy",
    "online art classes",
    "online dance classes",
    "online education India",
    "Grade 1 to 12 online",
  ],

  // ── Open Graph ──
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "ePathshala Online School",
    title: "ePathshala Online | India's Recognized Online School",
    description:
      "India's recognized online CBSE school with AI/Robotics, Sports, Art & Dance programs. Admissions open for 2026-27.",
    images: [
      {
        url: "/images/footerlogo.webp",
        width: 1200,
        height: 630,
        alt: "ePathshala Online School",
      },
    ],
  },

  // ── Twitter Card ──
  twitter: {
    card: "summary_large_image",
    title: "ePathshala Online | India's Recognized Online School",
    description:
      "India's recognized online CBSE school with AI/Robotics, Sports, Art & Dance programs. Admissions open for 2026-27.",
    images: ["/images/footerlogo.webp"],
  },

  // ── Canonical ──
  alternates: {
    canonical: siteUrl,
  },

  // ── Search Engine Verification ──
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
    other: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
      ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION }
      : undefined,
  },

  // ── Favicons ──
  icons: {
    icon: "/favicon.ico",
  },

  // ── Robots ──
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${plusJakartaSans.variable} ${playwriteAuQld.variable} ${oswald.variable} ${notoSans.variable} antialiased font-body`}
      >
        <Analytics />
        <RouteTracker />
        <CookieConsent />
        <JsonLd />
        <Header />
        {children}
        <Footer />
        <WhatsAppButton />
        <ScrollToTop />
      </body>
    </html>
  );
}
