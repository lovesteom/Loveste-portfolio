import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Réalisations & Études de cas (WordPress, SaaS, E-commerce, Mobile)",
  description:
    "Explorez les projets web, SaaS, e-commerce WooCommerce et applications mobiles réalisés par Ouéziza SETANGNI : Capchance, Pixelvision, Archis du Possible, Afrotouch-Kosmetics, E-ticket BJVERIF.",
  alternates: { canonical: "/projets" },
};

export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
