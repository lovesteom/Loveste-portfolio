"use client";

import Link from "next/link";
import { Star, Download, CheckCircle2, ArrowRight, ShieldCheck } from "lucide-react";
import { useLang } from "@/context/LanguageContext";
import { PLUGINS, t } from "@/data/portfolio";
import { PageBanner } from "@/components/PageBanner";
import { PreFooterCta } from "@/components/PreFooterCta";

export default function PluginsPage() {
  const { lang } = useLang();

  return (
    <>
      <PageBanner
        title={lang === "fr" ? "Plugins WordPress" : "WordPress Plugins"}
        subtitle={
          lang === "fr"
            ? "Des extensions WordPress et WooCommerce développées sur mesure pour répondre à des besoins métier concrets."
            : "Custom WordPress and WooCommerce plugins engineered for real business workflows."
        }
        breadcrumbs={[{ label: lang === "fr" ? "Plugins WordPress" : "WP Plugins" }]}
      />

      <section className="bg-white py-16 md:py-22">
        <div className="mx-auto max-w-[1200px] px-5 md:px-8">
          <div className="mb-10 max-w-2xl">
            <span className="section-kicker">
              {lang === "fr" ? "Extensions sur mesure" : "Custom extensions"}
            </span>
            <h2 className="text-2xl font-bold text-[#09090b] sm:text-3xl">
              {lang === "fr"
                ? "Plugins WordPress & WooCommerce prêts pour la production"
                : "Production-ready WordPress & WooCommerce plugins"}
            </h2>
          </div>

          <div className="grid gap-8 lg:grid-cols-3">
            {PLUGINS.map((plugin) => (
              <div
                key={plugin.id}
                id={plugin.id}
                className="yu-card flex flex-col justify-between border-t-4 border-t-[#f59e0b] p-7"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-[6px] border border-[#fde68a] bg-[#fffbeb] px-3 py-1 text-xs font-semibold text-[#b45309]">
                      {plugin.version}
                    </span>
                    {plugin.popular && (
                      <span className="rounded-[6px] bg-[#f59e0b] px-3 py-1 text-xs font-bold text-[#09090b]">
                        {lang === "fr" ? "Populaire" : "Popular"}
                      </span>
                    )}
                  </div>

                  <h2 className="mt-4 text-2xl font-bold text-[#09090b]">
                    {t(plugin.name, lang)}
                  </h2>

                  <div className="mt-2 flex items-center gap-4 text-xs font-semibold text-[#52525b]">
                    <span className="inline-flex items-center gap-1 text-[#b45309]">
                      <Star className="h-4 w-4 fill-[#f59e0b] text-[#f59e0b]" />
                      {plugin.rating} / 5
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Download className="h-3.5 w-3.5 text-[#b45309]" />
                      {plugin.downloads} {lang === "fr" ? "téléchargements" : "downloads"}
                    </span>
                  </div>

                  <p className="mt-4 text-sm text-[#52525b]">
                    {t(plugin.description, lang)}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-[#e4e4e7] pt-4 text-sm text-[#18181b]">
                    {plugin.features[lang].map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#b45309]" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-[#e4e4e7] pt-5">
                  <div className="mb-4 flex flex-wrap gap-1.5">
                    {plugin.tags[lang].map((tag) => (
                      <span
                        key={tag}
                        className="rounded-[6px] border border-[#e4e4e7] bg-[#faf9f6] px-2.5 py-0.5 text-xs font-medium text-[#18181b]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <Link
                    href={`/contact?subject=${encodeURIComponent(t(plugin.name, lang))}`}
                    className="yu-btn-primary w-full"
                  >
                    <Download className="h-4 w-4" />
                    <span>
                      {lang === "fr" ? "Obtenir le plugin" : "Request plugin"}
                    </span>
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-14 rounded-[12px] border border-[#e4e4e7] bg-[#faf9f6] p-8 md:flex md:items-center md:justify-between">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[10px] bg-[#f59e0b] text-[#09090b]">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-[#09090b]">
                  {lang === "fr"
                    ? "Besoin d'un plugin WordPress sur mesure ?"
                    : "Need a custom WordPress plugin?"}
                </h3>
                <p className="mt-1 text-sm text-[#52525b]">
                  {lang === "fr"
                    ? "Connecteur API, automatisation WooCommerce, espace membre ou outil métier : développons votre extension dédiée."
                    : "API connector, WooCommerce automation, member portal, or custom business logic: let's build your dedicated plugin."}
                </p>
              </div>
            </div>
            <Link href="/contact" className="yu-btn-primary mt-5 shrink-0 md:mt-0">
              <span>{lang === "fr" ? "Me contacter" : "Contact me"}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <PreFooterCta />
    </>
  );
}
