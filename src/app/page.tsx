"use client";

import Link from "next/link";
import {
  ArrowRight,
  Star,
  CheckCircle2,
  Plus,
  Download,
  ExternalLink,
  Layers,
  Code2,
  Smartphone,
  Gauge,
} from "lucide-react";
import { useLang } from "@/context/LanguageContext";
import {
  BLOG_ARTICLES,
  CERTIFICATIONS,
  EXPERTISE_LEVERS,
  FAQS,
  HERO_KPIS,
  METHOD_STEPS,
  PLUGINS,
  PROFILE,
  PROJECTS,
  SERVICES,
  WHY_ITEMS,
  t,
} from "@/data/portfolio";
import { ProjectCard } from "@/components/ProjectCard";
import { PreFooterCta } from "@/components/PreFooterCta";
import { MidPageCta } from "@/components/MidPageCta";
import { FaqJsonLd } from "@/components/JsonLd";

const SERVICE_ICONS = [Layers, Code2, Smartphone, Gauge];

export default function HomePage() {
  const { lang } = useLang();
  const featuredProjects = PROJECTS.filter((p) => p.featured).slice(0, 6);
  const featuredArticles = [
    BLOG_ARTICLES.find((a) => a.categorySlug === "wordpress"),
    BLOG_ARTICLES.find((a) => a.categorySlug === "developpement"),
    BLOG_ARTICLES.find((a) => a.categorySlug === "mobile"),
    BLOG_ARTICLES.find((a) => a.categorySlug === "seo"),
  ].filter((a): a is NonNullable<typeof a> => Boolean(a));

  return (
    <>
      {/* 1. SPLIT HERO */}
      <section className="relative overflow-hidden bg-white py-14 md:py-20">
        <div className="mx-auto grid max-w-[1200px] items-center gap-12 px-5 md:px-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h1 className="font-[family-name:var(--font-outfit)] text-[2.2rem] font-bold leading-[1.08] text-[#09090b] sm:text-[2.8rem] lg:text-[3.35rem]">
              {lang === "fr"
                ? "Expert Web, SaaS & Mobile — WordPress, Next.js et SEO"
                : "Web, SaaS & Mobile Expert — WordPress, Next.js & SEO"}
            </h1>

            <p className="mt-5 max-w-2xl text-lg text-[#52525b]">
              {lang === "fr"
                ? "Fort de plus de 9 ans d'expérience, je conçois des plateformes SaaS sur mesure, des sites WordPress, des boutiques WooCommerce et des apps mobiles rapides, sécurisés et optimisés pour la conversion."
                : "With over 9 years of experience, I build custom SaaS platforms, WordPress websites, WooCommerce stores, and mobile applications that are fast, secure, and conversion-focused."}
            </p>

            {/* Harmonized Primary & Secondary CTAs */}
            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <Link href="/contact" className="yu-btn-primary">
                <span>
                  {lang === "fr" ? "Parlons de votre projet" : "Discuss your project"}
                </span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/projets" className="yu-btn-secondary">
                {lang === "fr" ? "Voir mes réalisations" : "View my projects"}
              </Link>
            </div>

            {/* 3 KPI Stat Cards */}
            <div className="mt-9 grid grid-cols-3 gap-3 sm:gap-4">
              {HERO_KPIS.map((kpi, idx) => (
                <div
                  key={idx}
                  className="rounded-[10px] border border-[#e4e4e7] bg-[#faf9f6] p-4 shadow-[0_6px_18px_rgba(9,9,11,0.04)]"
                >
                  <div className="font-[family-name:var(--font-outfit)] text-2xl font-extrabold text-[#b45309] sm:text-[30px]">
                    {kpi.value}
                  </div>
                  <div className="mt-1 text-xs font-medium text-[#52525b] sm:text-sm">
                    {t(kpi.label, lang)}
                  </div>
                </div>
              ))}
            </div>

            {/* Expertise Pills */}
            <div className="mt-6 flex flex-wrap gap-2">
              {[
                "Plateformes SaaS",
                "WordPress & WooCommerce",
                "Next.js & React",
                "React Native / FlutterFlow",
                "SEO Technique",
              ].map((pill) => (
                <span key={pill} className="yu-pill">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#b45309]" />
                  <span>{pill}</span>
                </span>
              ))}
            </div>
          </div>

          {/* Right Column: Portrait */}
          <div className="flex justify-center lg:col-span-5 lg:justify-end">
            <div className="relative w-full max-w-[390px]">
              <div className="absolute -inset-4 rounded-full bg-[#fffbeb] ring-1 ring-[#fde68a]" />
              <div className="relative overflow-hidden rounded-[16px] border border-[#e4e4e7] bg-white p-3 shadow-[0_14px_34px_rgba(9,9,11,0.09)]">
                <img
                  src={PROFILE.photoPrimary}
                  alt={PROFILE.fullName}
                  className="aspect-[4/4.6] w-full rounded-[12px] object-cover object-top"
                />
                <div className="mt-3 flex items-center justify-between rounded-[8px] bg-[#faf9f6] px-4 py-2.5">
                  <div>
                    <div className="font-[family-name:var(--font-outfit)] text-sm font-bold text-[#09090b]">
                      {PROFILE.name}
                    </div>
                    <div className="text-xs text-[#52525b]">
                      {t(PROFILE.location, lang)}
                    </div>
                  </div>
                  <span className="rounded-[6px] bg-[#f59e0b] px-3 py-1 text-[11px] font-bold text-[#09090b]">
                    {lang === "fr" ? "Disponible" : "Available"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. POSITIONNEMENT / BIO */}
      <section className="bg-[#faf9f6] py-16 md:py-22">
        <div className="mx-auto max-w-[1200px] px-5 md:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="section-kicker">
                {lang === "fr" ? "Positionnement" : "Positioning"}
              </span>
              <h2 className="text-2xl font-bold text-[#09090b] sm:text-3xl">
                {lang === "fr"
                  ? "De la conception technique à la mise en production"
                  : "From technical architecture to production launch"}
              </h2>
              <p className="mt-4 text-base text-[#52525b]">
                {lang === "fr"
                  ? "J'accompagne les entreprises, agences et fondateurs dans la transformation de leurs idées en produits numériques fiables, rapides et évolutifs. Spécialisé en développement SaaS (Next.js, React, Node.js), WordPress, mobile (React Native / FlutterFlow) et SEO, j'interviens de l'architecture produit à la mise en production."
                  : "I help companies, agencies, and founders turn ideas into reliable, fast, scalable digital products. Specializing in SaaS development (Next.js, React, Node.js), WordPress, mobile (React Native / FlutterFlow), and SEO, I handle everything from product architecture to production launch."}
              </p>
              <div className="mt-6 flex flex-wrap gap-3.5">
                <Link href="/a-propos" className="yu-btn-secondary">
                  <span>{lang === "fr" ? "Découvrir mon parcours" : "Explore my background"}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={PROFILE.cvPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="yu-btn-secondary"
                >
                  <Download className="h-4 w-4 text-[#b45309]" />
                  <span>{lang === "fr" ? "Télécharger CV" : "Download CV"}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-[12px] border border-[#e4e4e7] bg-white p-6 shadow-[0_8px_24px_rgba(9,9,11,0.05)]">
                <div className="text-xs font-bold uppercase tracking-wider text-[#b45309]">
                  {lang === "fr" ? "Plateformes vérifiées" : "Verified marketplaces"}
                </div>
                <div className="mt-4 space-y-3">
                  {PROFILE.freelancePlatforms.map((platform) => (
                    <a
                      key={platform.name}
                      href={platform.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-[8px] border border-[#e4e4e7] p-3 transition-colors hover:border-[#f59e0b] hover:bg-[#fffbeb]"
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={platform.logo}
                          alt={platform.name}
                          className="h-9 w-9 rounded-md object-cover"
                        />
                        <div>
                          <div className="text-sm font-bold text-[#09090b]">
                            {platform.name}
                          </div>
                          <div className="text-xs text-[#52525b]">
                            {t(platform.desc, lang)}
                          </div>
                        </div>
                      </div>
                      <ExternalLink className="h-4 w-4 text-[#52525b]" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. ALL-IN-ONE LEVERS */}
      <section className="bg-white py-16 md:py-22">
        <div className="mx-auto max-w-[1200px] px-5 text-center md:px-8">
          <span className="section-kicker">
            {lang === "fr"
              ? "Un seul interlocuteur, tous les leviers"
              : "One expert, every technical lever"}
          </span>
          <h2 className="mx-auto max-w-2xl text-2xl font-bold text-[#09090b] sm:text-3xl">
            {lang === "fr"
              ? "Une maîtrise complète de la chaîne web & mobile"
              : "End-to-end mastery of the web & mobile stack"}
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-base text-[#52525b]">
            {lang === "fr"
              ? "Inutile de multiplier les prestataires : du design d'interface au déploiement, en passant par le SEO technique et les plugins sur mesure, tout est pensé de manière cohérente."
              : "No need to juggle multiple vendors: from UI integration to deployment, technical SEO, and custom plugins, everything works together seamlessly."}
          </p>

          <div className="mx-auto mt-8 flex max-w-3xl flex-wrap justify-center gap-2.5">
            {EXPERTISE_LEVERS.map((lever) => (
              <span
                key={lever}
                className="rounded-full border border-[#fde68a] bg-[#fffbeb] px-4 py-2 text-sm font-medium text-[#09090b]"
              >
                {lever}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 4. METHOD 01-06 */}
      <section className="bg-[#faf9f6] py-16 md:py-22">
        <div className="mx-auto max-w-[1200px] px-5 md:px-8">
          <div className="max-w-2xl">
            <span className="section-kicker">
              {lang === "fr" ? "Concrètement" : "My process"}
            </span>
            <h2 className="text-2xl font-bold text-[#09090b] sm:text-3xl">
              {lang === "fr"
                ? "Une méthode structurée en 6 étapes"
                : "A structured 6-step delivery method"}
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {METHOD_STEPS.map((step) => (
              <div key={step.num} className="yu-card p-6">
                <div className="font-[family-name:var(--font-outfit)] text-sm font-extrabold text-[#b45309]">
                  {step.num}
                </div>
                <h3 className="mt-2 text-lg font-bold text-[#09090b]">
                  {t(step.title, lang)}
                </h3>
                <p className="mt-2 text-sm text-[#52525b]">{t(step.desc, lang)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CORE SERVICES PILLARS */}
      <section className="bg-white py-16 md:py-22">
        <div className="mx-auto max-w-[1200px] px-5 md:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="section-kicker">
                {lang === "fr" ? "Expertises" : "Services"}
              </span>
              <h2 className="text-2xl font-bold text-[#09090b] sm:text-3xl">
                {lang === "fr"
                  ? "Mes 4 piliers d'accompagnement"
                  : "4 core areas of expertise"}
              </h2>
            </div>
            <Link
              href="/services"
              className="yu-btn-secondary yu-btn-sm"
            >
              <span>{lang === "fr" ? "Toutes les expertises" : "All services"}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {SERVICES.map((service, index) => {
              const Icon = SERVICE_ICONS[index % SERVICE_ICONS.length];
              return (
                <div key={service.slug} className="yu-card flex flex-col justify-between p-7">
                  <div>
                    <div className="flex h-11 w-11 items-center justify-center rounded-[8px] bg-[#fffbeb] border border-[#fde68a] text-[#b45309]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 text-xl font-bold text-[#09090b]">
                      {t(service.title, lang)}
                    </h3>
                    <p className="mt-2.5 text-sm text-[#52525b]">
                      {t(service.shortDesc, lang)}
                    </p>
                  </div>
                  <div className="mt-6 border-t border-[#e4e4e7] pt-4">
                    <Link
                      href={`/services/${service.slug}`}
                      className="yu-btn-secondary yu-btn-sm"
                    >
                      <span>{lang === "fr" ? "En savoir plus" : "Learn more"}</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* MID-PAGE CTA #1 */}
      <MidPageCta
        variant="warm"
        sectionBg="white"
        title={{
          fr: "Vous avez un projet web, SaaS ou mobile en tête ?",
          en: "Have a web, SaaS, or mobile project in mind?",
        }}
        description={{
          fr: "Recevez un cadrage technique clair et un devis réaliste sous 24 à 48h pour passer rapidement à l'action.",
          en: "Get a clear technical scope and realistic estimate within 24–48 hours to move forward quickly.",
        }}
      />

      {/* 6. COURSERA CERTIFICATIONS (Yoann Uzan Accreditations layout) */}
      <section className="bg-[#faf9f6] py-16 md:py-22">
        <div className="mx-auto max-w-[1140px] px-5 md:px-8">
          <div className="text-center">
            <span className="section-kicker">
              {lang === "fr" ? "Certifications" : "Certifications"}
            </span>
            <h2 className="text-2xl font-bold text-[#09090b] sm:text-3xl">
              {lang === "fr"
                ? "Des certifications officielles qui valident mon expertise"
                : "Official certifications validating my expertise"}
            </h2>
            <p className="mx-auto mt-2.5 max-w-xl text-sm text-[#52525b]">
              {lang === "fr"
                ? "Sélection parmi plus de 30 certifications et spécialisations obtenues et vérifiables sur Coursera."
                : "Selected from 30+ verified courses and specializations completed on Coursera."}
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {CERTIFICATIONS.map((cert) => (
              <a
                key={cert.url}
                href={cert.url}
                target="_blank"
                rel="noopener noreferrer"
                className="yu-card group flex flex-col justify-between overflow-hidden"
              >
                <div>
                  <div className="aspect-[16/10] w-full overflow-hidden border-b border-[#e4e4e7] bg-[#faf9f6]">
                    <img
                      src={cert.previewImage}
                      alt={t(cert.title, lang)}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-6 text-center">
                    <h3 className="text-base font-bold text-[#09090b] group-hover:text-[#b45309]">
                      {t(cert.title, lang)}
                    </h3>
                    <p className="mt-2 text-sm text-[#52525b]">
                      {t(cert.description, lang)}
                    </p>
                  </div>
                </div>

                <div className="pb-5 text-center">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#b45309]">
                    <span>
                      {cert.issuer} • {t(cert.date, lang)}
                    </span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 7. PORTFOLIO SHOWCASE */}
      <section className="bg-white py-16 md:py-22">
        <div className="mx-auto max-w-[1200px] px-5 md:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="section-kicker">
                {lang === "fr" ? "Portfolio" : "Portfolio"}
              </span>
              <h2 className="text-2xl font-bold text-[#09090b] sm:text-3xl">
                {lang === "fr"
                  ? "Zoom sur quelques réalisations"
                  : "Featured projects"}
              </h2>
            </div>
            <Link href="/projets" className="yu-btn-secondary yu-btn-sm">
              <span>
                {lang === "fr"
                  ? `Voir les ${PROJECTS.length} projets`
                  : `View all ${PROJECTS.length} projects`}
              </span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* MID-PAGE CTA #2 */}
      <MidPageCta
        variant="dark"
        sectionBg="white"
        kicker={{ fr: "Passez à la vitesse supérieure", en: "Scale your digital product" }}
        title={{
          fr: "Travaillons ensemble pour transformer votre idée en produit rentable",
          en: "Let's work together to turn your idea into a high-performing product",
        }}
        description={{
          fr: "Site WordPress, boutique WooCommerce, plateforme SaaS Next.js ou app mobile : un interlocuteur unique du design au SEO.",
          en: "WordPress site, WooCommerce store, Next.js SaaS, or mobile app: one dedicated expert from UI to SEO.",
        }}
      />

      {/* 8. WORDPRESS PLUGINS */}
      <section className="bg-[#faf9f6] py-16 md:py-22">
        <div className="mx-auto max-w-[1200px] px-5 md:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="section-kicker">
                {lang === "fr" ? "Extensions WordPress" : "WordPress Plugins"}
              </span>
              <h2 className="text-2xl font-bold text-[#09090b] sm:text-3xl">
                {lang === "fr"
                  ? "Des plugins conçus pour des besoins réels"
                  : "Custom plugins built for real workflows"}
              </h2>
            </div>
            <Link href="/plugins" className="yu-btn-secondary yu-btn-sm">
              <span>{lang === "fr" ? "Explorer les plugins" : "Explore plugins"}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {PLUGINS.map((plugin) => (
              <div
                key={plugin.id}
                className="yu-card flex flex-col justify-between border-t-4 border-t-[#f59e0b] p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-[6px] bg-[#fffbeb] border border-[#fde68a] px-2.5 py-0.5 text-xs font-semibold text-[#b45309]">
                      {plugin.version}
                    </span>
                    {plugin.popular && (
                      <span className="rounded-[6px] bg-[#f59e0b] px-2.5 py-0.5 text-[11px] font-bold text-[#09090b]">
                        {lang === "fr" ? "Populaire" : "Popular"}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-3 text-lg font-bold text-[#09090b]">
                    {t(plugin.name, lang)}
                  </h3>
                  <div className="mt-1.5 flex items-center gap-3 text-xs font-medium text-[#52525b]">
                    <span className="inline-flex items-center gap-1 text-[#b45309]">
                      <Star className="h-3.5 w-3.5 fill-[#f59e0b] text-[#f59e0b]" />
                      {plugin.rating}
                    </span>
                    <span>•</span>
                    <span>
                      {plugin.downloads} {lang === "fr" ? "téléchargements" : "downloads"}
                    </span>
                  </div>
                  <p className="mt-3 text-sm text-[#52525b]">
                    {t(plugin.description, lang)}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[#e4e4e7] pt-4">
                  {plugin.tags[lang].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-[6px] bg-[#faf9f6] border border-[#e4e4e7] px-2.5 py-0.5 text-[11px] font-medium text-[#18181b]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. WHY WORK WITH ME */}
      <section className="bg-white py-16 md:py-22">
        <div className="mx-auto max-w-[1200px] px-5 md:px-8">
          <div className="max-w-2xl">
            <span className="section-kicker">
              {lang === "fr" ? "Engagement" : "Why work with me"}
            </span>
            <h2 className="text-2xl font-bold text-[#09090b] sm:text-3xl">
              {lang === "fr"
                ? "Freelance, avec la rigueur d'une équipe senior"
                : "Independent agility with senior engineering rigor"}
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_ITEMS.map((item, idx) => (
              <div key={idx} className="yu-card p-6">
                <h3 className="text-lg font-bold text-[#09090b]">
                  {t(item.title, lang)}
                </h3>
                <p className="mt-2 text-sm text-[#52525b]">{t(item.desc, lang)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. BLOG PREVIEW */}
      <section className="bg-[#faf9f6] py-16 md:py-22">
        <div className="mx-auto max-w-[1200px] px-5 md:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="section-kicker">Blog</span>
              <h2 className="text-2xl font-bold text-[#09090b] sm:text-3xl">
                {lang === "fr" ? "Mes derniers articles" : "Latest articles"}
              </h2>
            </div>
            <Link href="/blog" className="yu-btn-secondary yu-btn-sm">
              <span>{lang === "fr" ? "Tous les articles" : "All articles"}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredArticles.map((article) => (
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
                    <div className="flex items-center justify-between text-xs font-semibold text-[#b45309]">
                      <span>{t(article.category, lang)}</span>
                      <span className="text-[#52525b]">{article.readTime}</span>
                    </div>
                    <h3 className="mt-2.5 text-base font-bold text-[#09090b] group-hover:text-[#b45309]">
                      {t(article.title, lang)}
                    </h3>
                    <p className="mt-2 line-clamp-3 text-xs text-[#52525b]">
                      {t(article.excerpt, lang)}
                    </p>
                  </div>
                </div>
                <div className="mx-5 mt-4 flex items-center justify-between border-t border-[#e4e4e7] py-3.5 text-xs text-[#52525b]">
                  <span>{t(article.date, lang)}</span>
                  <span className="font-semibold text-[#b45309]">
                    {lang === "fr" ? "Lire →" : "Read →"}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 11. FAQ ACCORDION */}
      <section className="bg-white py-16 md:py-22">
        <div className="mx-auto max-w-[900px] px-5 md:px-8">
          <div className="text-center">
            <span className="section-kicker">FAQ</span>
            <h2 className="text-2xl font-bold text-[#09090b] sm:text-3xl">
              {lang === "fr"
                ? "Vos questions, mes réponses"
                : "Frequently asked questions"}
            </h2>
          </div>

          <div className="mt-10 space-y-3.5">
            {FAQS.map((faq, idx) => (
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

      {/* 12. PRE-FOOTER CTA */}
      <PreFooterCta />
      <FaqJsonLd />
    </>
  );
}
