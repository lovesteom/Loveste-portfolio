import type { Metadata } from "next";
import { BLOG_ARTICLES, PROFILE, SITE_URL } from "@/data/portfolio";

const BASE_URL = SITE_URL;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = BLOG_ARTICLES.find((a) => a.slug === slug) ?? BLOG_ARTICLES[0];

  return {
    title: article.title.fr,
    description: article.excerpt.fr,
    alternates: { canonical: `/blog/${article.slug}` },
    openGraph: {
      title: `${article.title.fr} | Ouéziza SETANGNI`,
      description: article.excerpt.fr,
      url: `${BASE_URL}/blog/${article.slug}`,
      type: "article",
      images: [
        {
          url: article.image,
          width: 1200,
          height: 675,
          alt: article.title.fr,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${article.title.fr} | Ouéziza SETANGNI`,
      description: article.excerpt.fr,
      images: [article.image],
    },
  };
}

export default async function BlogSlugLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = BLOG_ARTICLES.find((a) => a.slug === slug) ?? BLOG_ARTICLES[0];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title.fr,
    description: article.excerpt.fr,
    image: `${BASE_URL}${article.image}`,
    url: `${BASE_URL}/blog/${article.slug}`,
    author: {
      "@type": "Person",
      name: PROFILE.fullName,
      url: BASE_URL,
    },
    publisher: {
      "@type": "Person",
      name: PROFILE.name,
    },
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
