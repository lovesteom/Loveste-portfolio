"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, ExternalLink } from "lucide-react";
import { useLang } from "@/context/LanguageContext";
import { PROJECTS, t } from "@/data/portfolio";
import { PageBanner } from "@/components/PageBanner";
import { ProjectCard } from "@/components/ProjectCard";
import { PreFooterCta } from "@/components/PreFooterCta";

export default function ProjectDetailPage() {
  const params = useParams<{ slug: string }>();
  const { lang } = useLang();

  const project = PROJECTS.find((p) => p.slug === params.slug) ?? PROJECTS[0];
  const similar = PROJECTS.filter((p) => p.slug !== project.slug).slice(0, 3);

  return (
    <>
      <PageBanner
        title={project.title}
        subtitle={t(project.shortDesc, lang)}
        breadcrumbs={[
          { label: lang === "fr" ? "Réalisations" : "Projects", href: "/projets" },
          { label: project.title },
        ]}
      />

      <section className="bg-white py-14 md:py-20">
        <div className="mx-auto max-w-[1200px] px-5 md:px-8">
          <Link
            href="/projets"
            className="yu-btn-secondary yu-btn-sm mb-8"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>
              {lang === "fr" ? "Retour aux réalisations" : "Back to all projects"}
            </span>
          </Link>

          <div className="grid items-start gap-10 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-6">
              <div className="overflow-hidden rounded-[12px] border border-[#e4e4e7] bg-[#faf9f6] p-2 shadow-[0_8px_24px_rgba(9,9,11,0.05)]">
                <img
                  src={project.image}
                  alt={project.title}
                  className="aspect-[16/10] w-full rounded-[8px] object-cover"
                />
              </div>

              {project.kpis && (
                <div className="grid grid-cols-2 gap-4 rounded-[10px] border border-[#e4e4e7] bg-[#faf9f6] p-5">
                  {project.kpis.map((kpi, idx) => (
                    <div key={idx}>
                      <div className="font-[family-name:var(--font-outfit)] text-2xl font-extrabold text-[#b45309]">
                        {kpi.value}
                      </div>
                      <div className="text-xs font-medium text-[#52525b]">
                        {t(kpi.label, lang)}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="lg:col-span-6">
              <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold">
                <span className="rounded-[6px] border border-[#fde68a] bg-[#fffbeb] px-3 py-1 text-[#b45309]">
                  {t(project.categoryLabel, lang)}
                </span>
                <span className="text-[#52525b]">
                  {project.client} • {project.year}
                </span>
              </div>

              <h2 className="mt-4 text-2xl font-bold text-[#09090b]">
                {lang === "fr" ? "Contexte & réalisation" : "Context & delivery"}
              </h2>
              <p className="mt-3 text-base text-[#52525b]">
                {t(project.fullDesc, lang)}
              </p>

              <h3 className="mt-7 text-lg font-bold text-[#09090b]">
                {lang === "fr" ? "Points clés du projet" : "Key highlights"}
              </h3>
              <ul className="mt-3 space-y-2.5 text-sm text-[#18181b]">
                {project.highlights[lang].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#b45309]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7">
                <div className="text-xs font-semibold uppercase tracking-wider text-[#52525b]">
                  {lang === "fr" ? "Technologies utilisées" : "Tech stack"}
                </div>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span key={tech} className="yu-pill">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3.5">
                {project.url && (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="yu-btn-primary"
                  >
                    <span>{lang === "fr" ? "Visiter le site" : "Visit website"}</span>
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}
                <Link href="/contact" className="yu-btn-secondary">
                  {lang === "fr"
                    ? "Un projet similaire ? Parlons-en"
                    : "Need a similar project?"}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#faf9f6] py-16 md:py-20">
        <div className="mx-auto max-w-[1200px] px-5 md:px-8">
          <h2 className="text-2xl font-bold text-[#09090b]">
            {lang === "fr" ? "Projets similaires" : "Similar projects"}
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {similar.map((item) => (
              <ProjectCard key={item.slug} project={item} />
            ))}
          </div>
        </div>
      </section>

      <PreFooterCta />
    </>
  );
}
