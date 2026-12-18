import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "À propos — Parcours, Expériences & Certifications",
  description:
    "Découvrez le parcours d'Ouéziza SETANGNI : 9+ ans d'expérience (KY-SOLUTIONS, AFMB, Wimtec), formations et 30+ certifications Coursera (IBM, HKUST, Meta, Johns Hopkins).",
  alternates: { canonical: "/a-propos" },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
