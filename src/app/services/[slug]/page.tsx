"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Plus } from "lucide-react";
import { useLang } from "@/context/LanguageContext";
import { BLOG_ARTICLES, PROJECTS, SERVICES, t } from "@/data/portfolio";
import { PageBanner } from "@/components/PageBanner";
import { ProjectCard } from "@/components/ProjectCard";
import { PreFooterCta } from "@/components/PreFooterCta";

export default function ServiceDetailPage() {
  const params = useParams<{ slug: string }>();
  const { lang } = useLang();

  const service = SERVICES.find((s) => s.slug === params.slug) ?? SERVICES[0];
  const relatedProjects = PROJECTS.slice(0, 3);
  const relatedArticles = BLOG_ARTICLES.filter(
    (a) => a.categorySlug === service.categorySlug
  ).slice(0, 3);

  return (
    <>
      <PageBanner
        title={t(service.title, lang)}
        subtitle={t(service.heroSubtitle, lang)}
        breadcrumbs={[
          { label: lang === "fr" ? "Expertises" : "Services", href: "/services" },
          { label: t(service.title, lang) },
        ]}
      />

      {/* Main Content + Sticky Sidebar */}
      <section className="bg-white py-16 md:py-22">
        <div className="mx-auto grid max-w-[1200px] items-start gap-12 px-5 md:px-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="section-kicker">{t(service.kicker, lang)}</span>
            <h2 className="text-2xl font-bold text-[#09090b] sm:text-3xl">
              {lang === "fr" ? "Ce que je mets en place pour vous" : "What I deliver for you"}
            </h2>
            <p className="mt-4 text-base text-[#52525b]">
              {t(service.overview, lang)}
            </p>

            {/* Detailed H2 / H3 Sections */}
            <div className="mt-10 space-y-8 border-t border-[#e4e4e7] pt-8">
              {service.detailedSections.map((sec, idx) => (
                <div key={idx}>
                  <h3 className="text-xl font-bold text-[#09090b]">
                    {t(sec.heading, lang)}
                  </h3>
                  <p className="mt-2.5 text-base leading-relaxed text-[#52525b]">
                    {t(sec.body, lang)}
                  </p>
                </div>
              ))}
            </div>

            {/* Use Cases */}
            <div className="mt-10 rounded-[12px] border border-[#e4e4e7] bg-[#faf9f6] p-6 sm:p-7">
              <h3 className="text-lg font-bold text-[#09090b]">
                {lang === "fr" ? "Cas d'usage fréquents" : "Common use cases"}
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#18181b]">
                {service.useCases[lang].map((uc, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#b45309]" />
                    <span>{uc}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Deliverables */}
            <h3 className="mt-10 text-xl font-bold text-[#09090b]">
              {lang === "fr" ? "Livrables inclus" : "Included deliverables"}
            </h3>
            <ul className="mt-4 space-y-3 text-base text-[#18181b]">
              {service.deliverables[lang].map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#b45309]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-2">
              {service.tags.map((tag) => (
                <span key={tag} className="yu-pill">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-5 lg:sticky lg:top-24 lg:col-span-5">
            {service.benefits.map((benefit, idx) => (
              <div
                key={idx}
                className="rounded-[12px] border border-[#e4e4e7] bg-[#faf9f6] p-6"
              >
                <h3 className="text-lg font-bold text-[#09090b]">
                  {t(benefit.title, lang)}
                </h3>
                <p className="mt-2 text-sm text-[#52525b]">
                  {t(benefit.desc, lang)}
                </p>
              </div>
            ))}

            <div className="rounded-[12px] border border-[#27272a] bg-[#09090b] p-6 text-white">
              <div className="text-xs font-bold uppercase tracking-wider text-[#f59e0b]">
                {lang === "fr" ? "Passons à l'action" : "Ready to start?"}
              </div>
              <h3 className="mt-2 text-xl font-bold text-white">
                {lang === "fr"
                  ? "Besoin d'un devis ou d'un audit ?"
                  : "Need a quote or technical audit?"}
              </h3>
              <p className="mt-2 text-sm text-[#d4d4d8]">
                {lang === "fr"
                  ? "Réponse sous 24 à 48h avec une estimation claire et réaliste."
                  : "Receive a clear scope and estimate within 24–48 hours."}
              </p>
              <Link href="/contact" className="yu-btn-primary mt-5">
                <span>{lang === "fr" ? "Parlons de votre projet" : "Discuss your project"}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Service-specific FAQ */}
      <section className="bg-[#faf9f6] py-16 md:py-20">
        <div className="mx-auto max-w-[900px] px-5 md:px-8">
          <div className="text-center">
            <span className="section-kicker">FAQ</span>
            <h2 className="text-2xl font-bold text-[#09090b] sm:text-3xl">
              {lang === "fr"
                ? "Questions fréquentes sur cette expertise"
                : "Frequently asked questions"}
            </h2>
          </div>

          <div className="mt-8 space-y-3.5">
            {service.faqs.map((faq, idx) => (
              <details
                key={idx}
                className="group rounded-[10px] border border-[#e4e4e7] bg-white px-6 py-4 shadow-[0_4px_14px_rgba(9,9,11,0.03)]"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-[family-name:var(--font-outfit)] text-[17px] font-semibold text-[#09090b]">
                  <span>{t(faq.q, lang)}</span>
                  <Plus className="h-5 w-5 shrink-0 text-[#b45309] transition-transform duration-200 group-open:rotate-45" />
                </summary>
                <p className="mt-3 border-t border-[#e4e4e7] pt-3 text-[15px] text-[#52525b]">
                  {t(faq.a, lang)}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Related Guides from Blog Silo */}
      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto max-w-[1200px] px-5 md:px-8">
          <div className="flex items-end justify-between gap-4">
            <div>
              <span className="section-kicker">
                {lang === "fr" ? "Guides associés" : "Related guides"}
              </span>
              <h2 className="text-2xl font-bold text-[#09090b]">
                {lang === "fr" ? "Articles & bonnes pratiques" : "Articles & best practices"}
              </h2>
            </div>
            <Link href="/blog" className="yu-btn-secondary yu-btn-sm">
              <span>{lang === "fr" ? "Tous les articles" : "All articles"}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedArticles.map((article) => (
              <Link
                key={article.slug}
                href={`/blog/${article.slug}`}
                className="yu-card group flex flex-col justify-between overflow-hidden"
              >
                <div>
                  <div className="aspect-[16/10] w-full overflow-hidden border-b border-[#e4e4e7] bg-[#faf9f6]">
                    <img
                      src={article.image}
                      alt={t(article.title, lang)}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-5 pb-0">
                    <div className="text-xs font-semibold text-[#b45309]">
                      {t(article.category, lang)} • {article.readTime}
                    </div>
                    <h3 className="mt-2 text-base font-bold text-[#09090b] group-hover:text-[#b45309]">
                      {t(article.title, lang)}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-xs text-[#52525b]">
                      {t(article.excerpt, lang)}
                    </p>
                  </div>
                </div>
                <div className="mx-5 mt-4 border-t border-[#e4e4e7] py-3.5 text-xs font-semibold text-[#b45309]">
                  {lang === "fr" ? "Lire l'article →" : "Read article →"}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Projects */}
      <section className="bg-[#faf9f6] py-16 md:py-20">
        <div className="mx-auto max-w-[1200px] px-5 md:px-8">
          <div className="flex items-end justify-between gap-4">
            <div>
              <span className="section-kicker">
                {lang === "fr" ? "Références" : "References"}
              </span>
              <h2 className="text-2xl font-bold text-[#09090b]">
                {lang === "fr" ? "Mes projets récents" : "Recent projects"}
              </h2>
            </div>
            <Link href="/projets" className="yu-btn-secondary yu-btn-sm">
              <span>{lang === "fr" ? "Tous les projets" : "All projects"}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>

      <PreFooterCta />
    </>
  );
}
