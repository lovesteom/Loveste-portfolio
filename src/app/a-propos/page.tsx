"use client";

import Link from "next/link";
import { Briefcase, GraduationCap, Download, ArrowRight, CheckCircle2, ExternalLink } from "lucide-react";
import { useLang } from "@/context/LanguageContext";
import { CERTIFICATIONS, EDUCATION, EXPERIENCES, PROFILE, SKILLS, t } from "@/data/portfolio";
import { PageBanner } from "@/components/PageBanner";
import { PreFooterCta } from "@/components/PreFooterCta";

export default function AboutPage() {
  const { lang } = useLang();

  return (
    <>
      <PageBanner
        title={
          lang === "fr"
            ? "À propos d'Ouéziza SETANGNI"
            : "About Ouéziza SETANGNI"
        }
        subtitle={
          lang === "fr"
            ? "Expert Web, SaaS & Mobile — WordPress, Next.js et SEO depuis plus de 9 ans"
            : "Web, SaaS & Mobile Expert — WordPress, Next.js & SEO with 9+ years of experience"
        }
        breadcrumbs={[{ label: lang === "fr" ? "À propos" : "About" }]}
      />

      <section className="bg-white py-16 md:py-22">
        <div className="mx-auto grid max-w-[1200px] items-center gap-12 px-5 md:px-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-[12px] border border-[#e4e4e7] bg-[#faf9f6] p-3 shadow-[0_8px_24px_rgba(9,9,11,0.06)]">
              <img
                src={PROFILE.photoSecondary}
                alt={PROFILE.fullName}
                className="aspect-[4/4.5] w-full rounded-[8px] object-cover object-top"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <span className="section-kicker">
              {lang === "fr" ? "Qui suis-je ?" : "Who am I?"}
            </span>
            <h2 className="text-2xl font-bold text-[#09090b] sm:text-3xl">
              {lang === "fr"
                ? "Allier exigence technique, performance SEO et sens du produit"
                : "Combining technical rigor, SEO performance, and product sense"}
            </h2>
            <p className="mt-4 text-base text-[#52525b]">
              {lang === "fr"
                ? "Basé à Cotonou au Bénin, je suis un expert passionné par la création de solutions web, SaaS et mobiles innovantes. Fort de plus de 9 ans d'expérience et de plus de 400 projets livrés, j'accompagne les entreprises dans la transformation de leurs idées en produits numériques performants, fiables et évolutifs."
                : "Based in Cotonou, Benin, I am an expert passionate about building innovative web, SaaS, and mobile solutions. With 9+ years of experience and over 400 delivered projects, I help businesses turn ideas into high-performance, reliable, scalable digital products."}
            </p>
            <p className="mt-3 text-base text-[#52525b]">
              {lang === "fr"
                ? "Spécialisé en WordPress, Next.js, React.js, Android (React Native / FlutterFlow) et SEO, j'interviens de la conception technique à la mise en production : intégration de maquettes, développement sur mesure, sécurité et optimisation continue."
                : "Specializing in WordPress, Next.js, React.js, Android (React Native / FlutterFlow), and SEO, I work from technical architecture to production release: UI integration, custom engineering, security, and ongoing optimization."}
            </p>

            <div className="mt-6 flex flex-wrap gap-3.5">
              <Link href="/contact" className="yu-btn-primary">
                <span>{lang === "fr" ? "Discuter d'un projet" : "Discuss a project"}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={PROFILE.cvPath}
                target="_blank"
                rel="noopener noreferrer"
                className="yu-btn-secondary"
              >
                <Download className="h-4 w-4 text-[#b45309]" />
                <span>{lang === "fr" ? "Télécharger CV (PDF)" : "Download CV (PDF)"}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#faf9f6] py-16 md:py-22">
        <div className="mx-auto max-w-[1200px] px-5 md:px-8">
          <div className="max-w-2xl">
            <span className="section-kicker">
              {lang === "fr" ? "Expérience professionnelle" : "Work Experience"}
            </span>
            <h2 className="text-2xl font-bold text-[#09090b] sm:text-3xl">
              {lang === "fr"
                ? "Un parcours bâti sur le terrain"
                : "A track record built in production"}
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {EXPERIENCES.map((exp, idx) => (
              <div key={idx} className="yu-card p-6 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-[6px] border border-[#fde68a] bg-[#fffbeb] px-3 py-1 text-xs font-semibold text-[#b45309]">
                    <Briefcase className="h-3.5 w-3.5" />
                    {exp.company}
                  </span>
                  <span className="text-xs font-semibold text-[#52525b]">
                    {t(exp.period, lang)}
                  </span>
                </div>
                <h3 className="mt-3 text-xl font-bold text-[#09090b]">
                  {t(exp.role, lang)}
                </h3>
                <p className="mt-2 text-sm text-[#52525b]">
                  {t(exp.description, lang)}
                </p>
                <ul className="mt-4 space-y-1.5 border-t border-[#e4e4e7] pt-4 text-sm text-[#18181b]">
                  {exp.highlights[lang].map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#b45309]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 md:py-22">
        <div className="mx-auto grid max-w-[1200px] gap-12 px-5 md:px-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="section-kicker">
              {lang === "fr" ? "Compétences techniques" : "Technical Skills"}
            </span>
            <h2 className="text-2xl font-bold text-[#09090b] sm:text-3xl">
              {lang === "fr"
                ? "Maîtrise des technologies"
                : "Technology proficiency"}
            </h2>
            <div className="mt-8 space-y-4">
              {SKILLS.map((skill) => (
                <div key={skill.name}>
                  <div className="mb-1.5 flex items-center justify-between text-sm font-semibold text-[#09090b]">
                    <span>{skill.name}</span>
                    <span className="text-[#b45309]">{skill.level}%</span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full border border-[#e4e4e7] bg-[#faf9f6]">
                    <div
                      className="h-full rounded-full bg-[#f59e0b]"
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <span className="section-kicker">
              {lang === "fr" ? "Formations" : "Education"}
            </span>
            <h2 className="text-2xl font-bold text-[#09090b] sm:text-3xl">
              {lang === "fr" ? "Diplômes & parcours" : "Academic background"}
            </h2>
            <div className="mt-8 space-y-4">
              {EDUCATION.map((edu, idx) => (
                <div
                  key={idx}
                  className="rounded-[10px] border border-[#e4e4e7] bg-[#faf9f6] p-5"
                >
                  <div className="flex items-center justify-between gap-2 text-xs font-semibold text-[#b45309]">
                    <span className="inline-flex items-center gap-1.5">
                      <GraduationCap className="h-4 w-4" />
                      {edu.school}
                    </span>
                    <span className="text-[#52525b]">{edu.period}</span>
                  </div>
                  <div className="mt-2 font-[family-name:var(--font-outfit)] text-base font-bold text-[#09090b]">
                    {t(edu.title, lang)}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-[10px] border border-[#e4e4e7] bg-[#faf9f6] p-5">
              <div className="text-sm font-bold text-[#09090b]">
                {lang === "fr" ? "Langues" : "Languages"}
              </div>
              <p className="mt-1.5 text-sm text-[#52525b]">
                {lang === "fr"
                  ? "Français (courant) • Anglais (intermédiaire)"
                  : "French (fluent) • English (intermediate)"}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications Coursera */}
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

      <PreFooterCta />
    </>
  );
}
