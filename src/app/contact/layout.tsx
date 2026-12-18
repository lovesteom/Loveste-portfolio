import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact & Devis — Discutons de votre projet Web, SaaS ou Mobile",
  description:
    "Contactez Ouéziza SETANGNI pour un audit, un devis ou un appel découverte de 30 minutes via Calendly, WhatsApp, ComeUp, Codeur.com ou Upwork.",
  alternates: { canonical: "/contact" },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
