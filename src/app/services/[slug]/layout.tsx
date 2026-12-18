import type { Metadata } from "next";
import { SERVICES } from "@/data/portfolio";

const BASE_URL = "https://oueziza.vercel.app";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug) ?? SERVICES[0];

  return {
    title: service.title.fr,
    description: service.heroSubtitle.fr,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: `${service.title.fr} | Ouéziza SETANGNI`,
      description: service.heroSubtitle.fr,
      url: `${BASE_URL}/services/${service.slug}`,
      type: "website",
    },
  };
}

export default async function ServiceSlugLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug) ?? SERVICES[0];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title.fr,
    description: service.overview.fr,
    url: `${BASE_URL}/services/${service.slug}`,
    provider: {
      "@id": `${BASE_URL}/#person`,
    },
    areaServed: "Worldwide",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {children}
    </>
  );
}
