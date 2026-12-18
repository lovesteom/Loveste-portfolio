"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ChevronRight } from "lucide-react";
import { useLang } from "@/context/LanguageContext";
import { BLOG_ARTICLES, PROFILE, t } from "@/data/portfolio";
import { PreFooterCta } from "@/components/PreFooterCta";

export default function BlogArticlePage() {
  const params = useParams<{ slug: string }>();
  const { lang } = useLang();

  const article =
    BLOG_ARTICLES.find((a) => a.slug === params.slug) ?? BLOG_ARTICLES[0];
  const related = BLOG_ARTICLES.filter(
    (a) => a.categorySlug === article.categorySlug && a.slug !== article.slug
  ).slice(0, 2);

  return (
    <>
      <section className="border-b border-[#e4e4e7] bg-[#faf9f6] py-14 md:py-18">
        <div className="mx-auto max-w-[900px] px-5 text-center md:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-4 flex flex-wrap items-center justify-center gap-1.5 text-xs font-medium text-[#52525b]"
          >
            <Link href="/" className="hover:text-[#b45309]">
              {lang === "fr" ? "Accueil" : "Home"}
            </Link>
            <ChevronRight className="h-3.5 w-3.5 opacity-60" />
            <Link href="/blog" className="hover:text-[#b45309]">
              Blog
            </Link>
            <ChevronRight className="h-3.5 w-3.5 opacity-60" />
            <span className="text-[#09090b]">{t(article.category, lang)}</span>
          </nav>

          <h1 className="font-[family-name:var(--font-outfit)] text-3xl font-bold leading-tight text-[#09090b] sm:text-4xl">
            {t(article.title, lang)}
          </h1>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-3 text-xs font-semibold text-[#52525b]">
            <span className="rounded-[6px] border border-[#fde68a] bg-[#fffbeb] px-3 py-1 text-[#b45309]">
              {t(article.category, lang)}
            </span>
            <span>{t(article.date, lang)}</span>
            <span>•</span>
            <span>{article.readTime}</span>
            <span>•</span>
            <span>{PROFILE.name}</span>
          </div>
        </div>
      </section>

      <article className="bg-white py-14 md:py-18">
        <div className="mx-auto max-w-[780px] px-5 md:px-8">
          <Link href="/blog" className="yu-btn-secondary yu-btn-sm mb-8">
            <ArrowLeft className="h-4 w-4" />
            <span>{lang === "fr" ? "Retour au blog" : "Back to blog"}</span>
          </Link>

          <div className="mb-8 overflow-hidden rounded-[12px] border border-[#e4e4e7] bg-[#faf9f6] shadow-[0_8px_24px_rgba(9,9,11,0.05)]">
            <img
              src={article.image}
              alt={t(article.title, lang)}
              className="aspect-[16/9] w-full object-cover"
            />
          </div>

          <p className="text-lg font-medium leading-relaxed text-[#09090b]">
            {t(article.excerpt, lang)}
          </p>

          <div className="mt-8 space-y-8">
            {article.sections.map((section, idx) => (
              <section key={idx}>
                <h2 className="text-xl font-bold text-[#09090b] sm:text-2xl">
                  {t(section.heading, lang)}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#52525b]">
                  {t(section.body, lang)}
                </p>
              </section>
            ))}
          </div>

          <div className="mt-14 border-t border-[#e4e4e7] pt-10">
            <h3 className="text-xl font-bold text-[#09090b]">
              {lang === "fr" ? "Articles connexes" : "Related articles"}
            </h3>
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/blog/${item.slug}`}
                  className="yu-card group overflow-hidden"
                >
                  <div className="aspect-[16/9] w-full overflow-hidden border-b border-[#e4e4e7] bg-[#faf9f6]">
                    <img
                      src={item.image}
                      alt={t(item.title, lang)}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-5">
                    <div className="text-xs font-semibold text-[#b45309]">
                      {t(item.category, lang)} • {item.readTime}
                    </div>
                    <div className="mt-2 font-[family-name:var(--font-outfit)] text-base font-bold text-[#09090b] group-hover:text-[#b45309]">
                      {t(item.title, lang)}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </article>

      <PreFooterCta />
    </>
  );
}
