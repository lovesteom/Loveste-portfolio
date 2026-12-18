import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Plugins WordPress & WooCommerce Sur Mesure",
  description:
    "Extensions WordPress développées par Ouéziza SETANGNI : WooTicket Verif (billetterie QR code), IA Secure (sécurité WordPress par IA) et WP Plongée Sous-Marine (réservation).",
  alternates: { canonical: "/plugins" },
};

export default function PluginsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
