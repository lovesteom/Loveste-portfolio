import type { Metadata } from "next";
import { PROJECTS } from "@/data/portfolio";

const BASE_URL = "https://oueziza.vercel.app";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug) ?? PROJECTS[0];

  return {
    title: `${project.title} — Étude de cas ${project.categoryLabel.fr}`,
    description: project.fullDesc.fr,
    alternates: { canonical: `/projets/${project.slug}` },
    openGraph: {
      title: `${project.title} | Ouéziza SETANGNI`,
      description: project.shortDesc.fr,
      url: `${BASE_URL}/projets/${project.slug}`,
      images: [{ url: project.image, alt: project.title }],
    },
  };
}

export default async function ProjectSlugLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug) ?? PROJECTS[0];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.fullDesc.fr,
    image: `${BASE_URL}${project.image}`,
    url: `${BASE_URL}/projets/${project.slug}`,
    creator: { "@id": `${BASE_URL}/#person` },
    keywords: project.stack.join(", "),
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
