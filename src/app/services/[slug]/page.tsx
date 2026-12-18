"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { useLang } from "@/context/LanguageContext";
import { PROJECTS, SERVICES, t } from "@/data/portfolio";
import { PageBanner } from "@/components/PageBanner";
import { ProjectCard } from "@/components/ProjectCard";
import { PreFooterCta } from "@/components/PreFooterCta";

export default function ServiceDetailPage() {
  const params = useParams<{ slug: string }>();
  const { lang } = useLang();

  const service = SERVICES.find((s) => s.slug === params.slug) ?? SERVICES[0];
  const relatedProjects = PROJECTS.slice(0, 3);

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

      <section className="bg-white py-16 md:py-22">
        <div className="mx-auto grid max-w-[1200px] gap-12 px-5 md:px-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="section-kicker">{t(service.kicker, lang)}</span>
            <h2 className="text-2xl font-bold text-[#09090b] sm:text-3xl">
              {lang === "fr" ? "Ce que je mets en place pour vous" : "What I deliver for you"}
            </h2>
            <p className="mt-4 text-base text-[#52525b]">
              {t(service.overview, lang)}
            </p>

            <h3 className="mt-8 text-lg font-bold text-[#09090b]">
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

          <div className="space-y-5 lg:col-span-5">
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

      <section className="bg-[#faf9f6] py-16 md:py-22">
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
