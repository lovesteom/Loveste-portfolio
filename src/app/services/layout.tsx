import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Expertises — WordPress, SaaS Next.js, Mobile & SEO Technique",
  description:
    "Services de développement sur mesure : création de sites WordPress & WooCommerce, plateformes SaaS Next.js/React, applications mobiles React Native/FlutterFlow et audit SEO.",
  alternates: { canonical: "/services" },
};

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
