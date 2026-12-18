import type { Metadata } from "next";
import { BLOG_ARTICLES, PROFILE } from "@/data/portfolio";

const BASE_URL = "https://oueziza.vercel.app";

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
      title: article.title.fr,
      description: article.excerpt.fr,
      url: `${BASE_URL}/blog/${article.slug}`,
      type: "article",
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
