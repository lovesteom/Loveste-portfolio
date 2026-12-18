import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog Technique — SEO, Next.js, WordPress & Performance Web",
  description:
    "Guides pratiques et retours d'expérience sur le SEO technique, Core Web Vitals, Next.js, WordPress Headless et l'optimisation des performances mobiles.",
  alternates: { canonical: "/blog" },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return children;
}
