"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Search, ArrowRight } from "lucide-react";
import { useLang } from "@/context/LanguageContext";
import { BLOG_ARTICLES, t } from "@/data/portfolio";
import { PageBanner } from "@/components/PageBanner";
import { PreFooterCta } from "@/components/PreFooterCta";

export default function BlogPage() {
  const { lang } = useLang();
  const [selectedCat, setSelectedCat] = useState<string>("all");
  const [query, setQuery] = useState("");

  const countBy = (slug: string) =>
    BLOG_ARTICLES.filter((a) => a.categorySlug === slug).length;

  const categories = [
    {
      slug: "all",
      label: {
        fr: `Tous (${BLOG_ARTICLES.length})`,
        en: `All (${BLOG_ARTICLES.length})`,
      },
    },
    {
      slug: "wordpress",
      label: {
        fr: `WordPress & WooCommerce (${countBy("wordpress")})`,
        en: `WordPress & WooCommerce (${countBy("wordpress")})`,
      },
    },
    {
      slug: "developpement",
      label: {
        fr: `SaaS, Next.js & React (${countBy("developpement")})`,
        en: `SaaS, Next.js & React (${countBy("developpement")})`,
      },
    },
    {
      slug: "mobile",
      label: {
        fr: `Mobile (React Native / Flutter) (${countBy("mobile")})`,
        en: `Mobile (React Native / Flutter) (${countBy("mobile")})`,
      },
    },
    {
      slug: "seo",
      label: {
        fr: `SEO & Performance (${countBy("seo")})`,
        en: `SEO & Performance (${countBy("seo")})`,
      },
    },
  ];

  const filtered = BLOG_ARTICLES.filter((article) => {
    const matchesCat = selectedCat === "all" || article.categorySlug === selectedCat;
    const text = `${t(article.title, lang)} ${t(article.excerpt, lang)}`.toLowerCase();
    const matchesQuery = text.includes(query.trim().toLowerCase());
    return matchesCat && matchesQuery;
  });

  return (
    <>
      <PageBanner
        title={lang === "fr" ? "Blog Technique & SEO" : "Tech & SEO Blog"}
        subtitle={
          lang === "fr"
            ? "Retours d'expérience, bonnes pratiques WordPress, Next.js et optimisation des performances web."
            : "Field notes, WordPress & Next.js best practices, and web performance guides."
        }
        breadcrumbs={[{ label: "Blog" }]}
      />

      <section className="bg-white py-14 md:py-20">
        <div className="mx-auto max-w-[1200px] px-5 md:px-8">
          <div className="flex flex-col justify-between gap-5 border-b border-[#e4e4e7] pb-6 md:flex-row md:items-center">
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat.slug}
                  type="button"
                  onClick={() => setSelectedCat(cat.slug)}
                  className={`min-h-[38px] rounded-[8px] px-4 py-1.5 text-sm font-semibold transition-colors cursor-pointer ${
                    selectedCat === cat.slug
                      ? "bg-[#f59e0b] text-[#09090b]"
                      : "border border-[#e4e4e7] bg-[#faf9f6] text-[#52525b] hover:border-[#f59e0b] hover:text-[#09090b]"
                  }`}
                >
                  {cat.label[lang]}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-72">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#52525b]" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  lang === "fr" ? "Rechercher un article..." : "Search articles..."
                }
                className="w-full rounded-[8px] border border-[#e4e4e7] bg-[#faf9f6] py-2 pl-10 pr-4 text-sm text-[#09090b] focus:border-[#f59e0b] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {filtered.map((article) => (
              <article
                key={article.slug}
                className="yu-card group flex flex-col justify-between overflow-hidden"
              >
                <div>
                  <Link
                    href={`/blog/${article.slug}`}
                    className="block aspect-[16/9] w-full overflow-hidden border-b border-[#e4e4e7] bg-[#faf9f6]"
                  >
                    <img
                      src={article.image}
                      alt={t(article.title, lang)}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      loading="lazy"
                    />
                  </Link>
                  <div className="p-7 pb-0">
                    <div className="flex items-center justify-between text-xs font-semibold">
                      <span className="rounded-[6px] border border-[#fde68a] bg-[#fffbeb] px-3 py-1 text-[#b45309]">
                        {t(article.category, lang)}
                      </span>
                      <span className="text-[#52525b]">
                        {t(article.date, lang)} • {article.readTime}
                      </span>
                    </div>

                    <h2 className="mt-4 text-xl font-bold text-[#09090b]">
                      <Link
                        href={`/blog/${article.slug}`}
                        className="hover:text-[#b45309]"
                      >
                        {t(article.title, lang)}
                      </Link>
                    </h2>

                    <p className="mt-2.5 text-sm text-[#52525b]">
                      {t(article.excerpt, lang)}
                    </p>
                  </div>
                </div>

                <div className="mx-7 mt-6 border-t border-[#e4e4e7] py-5">
                  <Link
                    href={`/blog/${article.slug}`}
                    className="yu-btn-primary yu-btn-sm"
                  >
                    <span>{lang === "fr" ? "Lire l'article" : "Read article"}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="mt-12 rounded-[10px] border border-[#e4e4e7] bg-[#faf9f6] p-8 text-center text-sm text-[#52525b]">
              {lang === "fr"
                ? "Aucun article ne correspond à votre recherche."
                : "No articles match your search."}
            </div>
          )}
        </div>
      </section>

      <PreFooterCta />
    </>
  );
}
