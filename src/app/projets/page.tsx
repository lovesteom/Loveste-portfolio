"use client";

import React, { useState } from "react";
import { useLang } from "@/context/LanguageContext";
import { PROJECTS } from "@/data/portfolio";
import { PageBanner } from "@/components/PageBanner";
import { ProjectCard } from "@/components/ProjectCard";
import { PreFooterCta } from "@/components/PreFooterCta";

type FilterCategory = "all" | "wordpress" | "ecommerce" | "nextjs" | "mobile";

export default function ProjectsPage() {
  const { lang } = useLang();
  const [filter, setFilter] = useState<FilterCategory>("all");

  const categories: { id: FilterCategory; label: { fr: string; en: string } }[] = [
    { id: "all", label: { fr: `Tous (${PROJECTS.length})`, en: `All (${PROJECTS.length})` } },
    { id: "wordpress", label: { fr: "WordPress", en: "WordPress" } },
    { id: "ecommerce", label: { fr: "E-commerce", en: "E-commerce" } },
    { id: "nextjs", label: { fr: "Web App / React", en: "Web App / React" } },
    { id: "mobile", label: { fr: "Mobile", en: "Mobile" } },
  ];

  const filtered =
    filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <>
      <PageBanner
        title={lang === "fr" ? "Réalisations" : "Projects"}
        subtitle={
          lang === "fr"
            ? "Sélection de sites WordPress, boutiques WooCommerce, applications web et mobiles livrés."
            : "Selected WordPress websites, WooCommerce stores, web apps, and mobile applications."
        }
        breadcrumbs={[{ label: lang === "fr" ? "Réalisations" : "Projects" }]}
      />

      <section className="bg-white py-14 md:py-20">
        <div className="mx-auto max-w-[1200px] px-5 md:px-8">
          <div className="mb-6">
            <span className="section-kicker">
              {lang === "fr" ? "Portfolio" : "Portfolio"}
            </span>
            <h2 className="text-2xl font-bold text-[#09090b] sm:text-3xl">
              {lang === "fr"
                ? "Projets WordPress, SaaS, E-commerce et Mobile livrés"
                : "Delivered WordPress, SaaS, E-commerce & Mobile Projects"}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setFilter(cat.id)}
                className={`min-h-[38px] rounded-[8px] px-4 py-1.5 text-sm font-semibold transition-all cursor-pointer ${
                  filter === cat.id
                    ? "bg-[#f59e0b] text-[#09090b] shadow-[0_6px_16px_rgba(245,158,11,0.22)]"
                    : "border border-[#e4e4e7] bg-[#faf9f6] text-[#52525b] hover:border-[#f59e0b] hover:text-[#09090b]"
                }`}
              >
                {cat.label[lang]}
              </button>
            ))}
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>

      <PreFooterCta />
    </>
  );
}
