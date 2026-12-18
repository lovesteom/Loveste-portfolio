"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { useLang } from "@/context/LanguageContext";
import { METHOD_STEPS, SERVICES, t } from "@/data/portfolio";
import { PageBanner } from "@/components/PageBanner";
import { PreFooterCta } from "@/components/PreFooterCta";

export default function ServicesPage() {
  const { lang } = useLang();

  return (
    <>
      <PageBanner
        title={lang === "fr" ? "Mes Expertises" : "My Services"}
        subtitle={
          lang === "fr"
            ? "Des solutions web, mobiles et SEO pensées pour la performance et la croissance de votre activité."
            : "Web, mobile, and SEO solutions engineered for performance and business growth."
        }
        breadcrumbs={[{ label: lang === "fr" ? "Expertises" : "Services" }]}
      />

      <section className="bg-white py-16 md:py-22">
        <div className="mx-auto max-w-[1200px] px-5 md:px-8">
          <div className="grid gap-8 md:grid-cols-2">
            {SERVICES.map((service) => (
              <div
                key={service.slug}
                className="yu-card flex flex-col justify-between p-7 sm:p-8"
              >
                <div>
                  <span className="section-kicker">{t(service.kicker, lang)}</span>
                  <h2 className="text-2xl font-bold text-[#09090b]">
                    {t(service.title, lang)}
                  </h2>
                  <p className="mt-3 text-base text-[#52525b]">
                    {t(service.overview, lang)}
                  </p>
                  <p className="mt-2.5 text-sm text-[#52525b]">
                    {t(service.detailedSections[0].body, lang)}
                  </p>
                  <ul className="mt-5 space-y-2 text-sm text-[#18181b]">
                    {service.deliverables[lang].slice(0, 5).map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#b45309]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#e4e4e7] pt-5">
                  <div className="flex flex-wrap gap-1.5">
                    {service.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-[6px] border border-[#e4e4e7] bg-[#faf9f6] px-2.5 py-0.5 text-xs font-medium text-[#18181b]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <Link
                    href={`/services/${service.slug}`}
                    className="yu-btn-secondary yu-btn-sm"
                  >
                    <span>{lang === "fr" ? "Détails de l'offre" : "Service details"}</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#faf9f6] py-16 md:py-22">
        <div className="mx-auto max-w-[1200px] px-5 md:px-8">
          <div className="max-w-2xl">
            <span className="section-kicker">
              {lang === "fr" ? "Méthodologie" : "Methodology"}
            </span>
            <h2 className="text-2xl font-bold text-[#09090b] sm:text-3xl">
              {lang === "fr"
                ? "Comment se déroule un projet ?"
                : "How we work together"}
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

      <PreFooterCta />
    </>
  );
}
