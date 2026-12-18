"use client";

import Link from "next/link";
import { Check, Mail, Phone, MapPin, Calendar, Star, FileText } from "lucide-react";
import { useLang } from "@/context/LanguageContext";
import { BLOG_ARTICLES, PROFILE, t } from "@/data/portfolio";

export function Footer() {
  const { lang } = useLang();
  const popularArticles = BLOG_ARTICLES.slice(0, 2);

  return (
    <footer className="text-[#e4e4e7]">
      <div className="bg-[#141418] py-14">
        <div className="mx-auto grid max-w-[1140px] gap-10 px-5 md:grid-cols-3 md:px-8">
          {/* Column 1: Contact */}
          <div>
            <h3 className="font-[family-name:var(--font-outfit)] text-lg font-bold text-white">
              {lang === "fr" ? "Contactez-moi" : "Contact me"}
            </h3>
            <p className="mt-3 text-sm font-semibold text-white">{PROFILE.fullName}</p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#d4d4d8]">
              <li>
                <a
                  href={PROFILE.phoneHref}
                  className="inline-flex items-center gap-2 transition-colors hover:text-[#f59e0b]"
                >
                  <Phone className="h-4 w-4 text-[#f59e0b]" />
                  <span>{PROFILE.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2 transition-colors hover:text-[#f59e0b]"
                >
                  <Mail className="h-4 w-4 text-[#f59e0b]" />
                  <span>{PROFILE.email}</span>
                </a>
              </li>
              <li className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[#f59e0b]" />
                <span>{t(PROFILE.location, lang)}</span>
              </li>
              <li className="pt-1">
                <a
                  href={PROFILE.calendlyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#f59e0b] underline-offset-4 hover:underline"
                >
                  <Calendar className="h-4 w-4" />
                  <span>
                    {lang === "fr"
                      ? "Réserver un appel visio (30 min)"
                      : "Book a 30-min discovery call"}
                  </span>
                </a>
              </li>
            </ul>
          </div>

          {/* Column 2: Centered Socials + Accreditations + Rating */}
          <div className="flex flex-col items-start md:items-center md:text-center">
            <div className="flex items-center gap-3">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex h-9 w-9 items-center justify-center rounded-[8px] bg-white/10 text-white transition-colors hover:bg-[#f59e0b] hover:text-[#09090b]"
              >
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                </svg>
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-[8px] bg-white/10 text-white transition-colors hover:bg-[#f59e0b] hover:text-[#09090b]"
              >
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                aria-label="Email"
                className="flex h-9 w-9 items-center justify-center rounded-[8px] bg-white/10 text-white transition-colors hover:bg-[#f59e0b] hover:text-[#09090b]"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>

            <ul className="mt-5 space-y-1.5 text-xs text-[#d4d4d8]">
              {[
                "WordPress & WooCommerce Expert",
                "Next.js, React & TypeScript",
                "React Native & FlutterFlow",
                "SEO Technique & Core Web Vitals",
              ].map((badge) => (
                <li key={badge} className="flex items-center gap-2 md:justify-center">
                  <Check className="h-3.5 w-3.5 text-[#f59e0b]" />
                  <span>{badge}</span>
                </li>
              ))}
            </ul>

            <div className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white">
              <div className="flex items-center text-[#f59e0b]">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-[#f59e0b]" />
                ))}
              </div>
              <span>
                {lang === "fr" ? "100% Satisfaction client" : "100% Client satisfaction"}
              </span>
            </div>

            <a
              href={PROFILE.cvPath}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#f59e0b] hover:underline"
            >
              <FileText className="h-3.5 w-3.5" />
              <span>{lang === "fr" ? "Télécharger mon CV (PDF)" : "Download CV (PDF)"}</span>
            </a>
          </div>

          {/* Column 3: Popular Articles */}
          <div>
            <h3 className="font-[family-name:var(--font-outfit)] text-lg font-bold text-white">
              {lang === "fr" ? "Articles populaires" : "Popular articles"}
            </h3>
            <div className="mt-4 space-y-4">
              {popularArticles.map((article) => (
                <Link
                  key={article.slug}
                  href={`/blog/${article.slug}`}
                  className="group block rounded-[8px] border border-white/10 bg-white/5 p-3.5 transition-colors hover:border-[#f59e0b]/50 hover:bg-white/10"
                >
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#f59e0b]">
                    {t(article.category, lang)} • {article.readTime}
                  </span>
                  <div className="mt-1 text-sm font-semibold text-white group-hover:underline">
                    {t(article.title, lang)}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="bg-[#09090b] py-4 text-center text-xs text-[#a1a1aa]">
        <div className="mx-auto flex max-w-[1140px] flex-col items-center justify-between gap-2 px-5 sm:flex-row md:px-8">
          <Link href="/mentions-legales" className="hover:text-white hover:underline">
            {lang === "fr" ? "Mentions légales" : "Legal notices"}
          </Link>
          <p>
            Copyright {PROFILE.name} © 2018 - 2026 |{" "}
            {lang === "fr" ? "Tous droits réservés" : "All rights reserved"}
          </p>
        </div>
      </div>
    </footer>
  );
}
