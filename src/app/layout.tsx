import type { Metadata } from "next";
import { Suspense } from "react";
import { Outfit, Albert_Sans } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingActions } from "@/components/FloatingActions";
import { GlobalJsonLd } from "@/components/JsonLd";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const albertSans = Albert_Sans({
  variable: "--font-albert-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://oueziza.vercel.app"),
  title: {
    default: "Ouéziza SETANGNI | Expert Web, SaaS & Mobile • WordPress, Next.js & SEO",
    template: "%s | Ouéziza SETANGNI",
  },
  description:
    "Expert WordPress, WooCommerce, SaaS (Next.js / React), Mobile (React Native / FlutterFlow) et SEO technique avec 9+ ans d'expérience et 400+ projets livrés à Cotonou et à l'international.",
  keywords: [
    "développeur WordPress freelance",
    "expert WordPress Cotonou Bénin",
    "développeur SaaS Next.js freelance",
    "création site WooCommerce sur mesure",
    "consultant SEO technique",
    "développeur React Native FlutterFlow",
    "plugin WordPress sur mesure",
    "refonte site web performance",
    "Ouéziza SETANGNI",
  ],
  authors: [{ name: "Ouéziza Loveste Om SETANGNI", url: "https://oueziza.vercel.app" }],
  creator: "Ouéziza SETANGNI",
  alternates: {
    canonical: "./",
  },
  icons: {
    icon: "/logo.jpg",
    shortcut: "/logo.jpg",
    apple: "/logo.jpg",
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    alternateLocale: "en_US",
    url: "https://oueziza.vercel.app",
    siteName: "Ouéziza SETANGNI — Portfolio",
    title: "Ouéziza SETANGNI | Expert Web, SaaS & Mobile • WordPress, Next.js & SEO",
    description:
      "9+ ans d'expérience, 400+ projets livrés : création de plateformes SaaS, sites WordPress, boutiques WooCommerce, apps mobiles et optimisation SEO.",
    images: [
      {
        url: "/images/ouez-om.jpg",
        width: 800,
        height: 920,
        alt: "Ouéziza SETANGNI — Expert Web, SaaS & Mobile",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    creator: "@oueziza",
    title: "Ouéziza SETANGNI | Expert Web, SaaS & Mobile • WordPress, Next.js & SEO",
    description:
      "Expert WordPress, SaaS (Next.js), Mobile et SEO technique. 9+ ans d'expérience, 400+ projets réalisés.",
    images: ["/images/ouez-om.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${outfit.variable} ${albertSans.variable}`}>
      <body className="flex min-h-screen flex-col bg-white text-[#52525b] antialiased">
        <GlobalJsonLd />
        <LanguageProvider>
          <Suspense fallback={<div className="h-[72px] border-b border-[#e4e4e7] bg-white" />}>
            <Header />
          </Suspense>
          <main className="flex-1">
            <Suspense fallback={<div className="min-h-[60vh] bg-white" />}>
              {children}
            </Suspense>
          </main>
          <Footer />
          <FloatingActions />
        </LanguageProvider>
      </body>
    </html>
  );
}
