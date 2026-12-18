"use client";

import {
  Calendar,
  Phone,
  Mail,
  MapPin,
  ExternalLink,
  Star,
} from "lucide-react";
import { useLang } from "@/context/LanguageContext";
import { HERO_KPIS, PROFILE, t } from "@/data/portfolio";
import { PageBanner } from "@/components/PageBanner";

export default function ContactPage() {
  const { lang } = useLang();

  return (
    <>
      <PageBanner
        title={lang === "fr" ? "Contactez-moi" : "Contact me"}
        subtitle={
          lang === "fr"
            ? "Parlons de votre projet web, SaaS, mobile ou SEO et définissons la meilleure approche."
            : "Let's discuss your web, SaaS, mobile, or SEO project and define the best approach."
        }
        breadcrumbs={[{ label: "Contact" }]}
      />

      <section className="bg-white py-16 md:py-22">
        <div className="mx-auto grid max-w-[1200px] items-start gap-10 px-5 md:px-8 lg:grid-cols-12">
          {/* Left Column: Direct Channels & Freelance Platforms with Real Icons/Logos */}
          <div className="space-y-8 lg:col-span-7">
            <div>
              <span className="section-kicker">
                {lang === "fr" ? "Contact direct" : "Direct contact"}
              </span>
              <h2 className="text-2xl font-bold text-[#09090b] sm:text-3xl">
                {lang === "fr"
                  ? "Échangeons directement sur votre projet"
                  : "Let's discuss your project directly"}
              </h2>
              <p className="mt-2.5 text-base text-[#52525b]">
                {lang === "fr"
                  ? "Choisissez le canal qui vous convient le mieux : appel découverte Calendly, WhatsApp, e-mail ou via vos plateformes de freelance préférées."
                  : "Pick the channel that works best for you: a Calendly discovery call, WhatsApp, email, or your preferred freelance marketplace."}
              </p>
            </div>

            {/* Direct Contact Cards */}
            <div className="grid gap-4 sm:grid-cols-2">
              <a
                href={`mailto:${PROFILE.email}`}
                className="yu-card flex items-center gap-4 p-5"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] border border-[#fde68a] bg-[#fffbeb] text-[#b45309]">
                  <Mail className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#52525b]">
                    Email
                  </div>
                  <div className="truncate text-sm font-bold text-[#09090b]">
                    {PROFILE.email}
                  </div>
                </div>
              </a>

              <a
                href={PROFILE.phoneHref}
                className="yu-card flex items-center gap-4 p-5"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] border border-[#fde68a] bg-[#fffbeb] text-[#b45309]">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#52525b]">
                    {lang === "fr" ? "Téléphone" : "Phone"}
                  </div>
                  <div className="text-sm font-bold text-[#09090b]">
                    {PROFILE.phone}
                  </div>
                </div>
              </a>

              <a
                href={PROFILE.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="yu-card flex items-center gap-4 p-5"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] bg-[#25d366] text-white">
                  <svg className="h-6 w-6 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2zm5.81 14.08c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.91-1.26-4.81-4.19-4.96-4.39-.14-.2-1.18-1.57-1.18-3 0-1.43.75-2.13 1.02-2.42.27-.29.59-.36.79-.36.2 0 .39.01.56.01.18 0 .42-.07.66.5.24.58.83 2.02.9 2.17.07.15.12.32.02.52-.1.2-.15.32-.3.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.61.17.29.76 1.25 1.63 2.02 1.12 1 2.06 1.31 2.36 1.46.3.15.47.13.64-.07.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.73.81 2.03.96.3.15.5.22.57.34.08.12.08.7-.16 1.38z" />
                  </svg>
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#52525b]">
                    WhatsApp
                  </div>
                  <div className="text-sm font-bold text-[#09090b]">
                    {lang === "fr" ? "Discussion instantanée" : "Instant chat"}
                  </div>
                </div>
              </a>

              <div className="yu-card flex items-center gap-4 p-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] border border-[#fde68a] bg-[#fffbeb] text-[#b45309]">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#52525b]">
                    {lang === "fr" ? "Localisation" : "Location"}
                  </div>
                  <div className="text-sm font-bold text-[#09090b]">
                    {t(PROFILE.location, lang)}
                  </div>
                </div>
              </div>
            </div>

            {/* Freelance Platforms with Real Logos */}
            <div>
              <h3 className="text-lg font-bold text-[#09090b]">
                {lang === "fr"
                  ? "Me retrouver sur les plateformes de freelance"
                  : "Find me on freelance platforms"}
              </h3>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {PROFILE.freelancePlatforms.map((platform) => (
                  <a
                    key={platform.name}
                    href={platform.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="yu-card flex flex-col justify-between p-5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <img
                        src={platform.logo}
                        alt={platform.name}
                        className="h-10 w-10 rounded-[8px] border border-[#e4e4e7] object-cover"
                      />
                      <ExternalLink className="h-4 w-4 text-[#52525b]" />
                    </div>
                    <div className="mt-3">
                      <div className="font-[family-name:var(--font-outfit)] text-base font-bold text-[#09090b]">
                        {platform.name}
                      </div>
                      <div className="mt-0.5 text-xs text-[#52525b]">
                        {t(platform.desc, lang)}
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Profile Card + Calendly Booking */}
          <div className="lg:col-span-5">
            <div className="rounded-[12px] border border-[#e4e4e7] bg-[#faf9f6] p-7 shadow-[0_10px_28px_rgba(9,9,11,0.06)]">
              <div className="flex items-center gap-4">
                <img
                  src={PROFILE.photoPrimary}
                  alt={PROFILE.fullName}
                  className="h-18 w-18 rounded-full border-2 border-[#f59e0b] object-cover object-top shadow-sm"
                />
                <div>
                  <h3 className="font-[family-name:var(--font-outfit)] text-lg font-bold text-[#09090b]">
                    {PROFILE.name}
                  </h3>
                  <p className="text-xs font-medium text-[#52525b]">
                    WordPress • SaaS • Next.js • Mobile • SEO
                  </p>
                  <div className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-[#b45309]">
                    <Star className="h-3.5 w-3.5 fill-[#f59e0b] text-[#f59e0b]" />
                    <span>
                      {lang === "fr" ? "100% Satisfaction client" : "100% Client satisfaction"}
                    </span>
                  </div>
                </div>
              </div>

              <a
                href={PROFILE.calendlyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="yu-btn-primary mt-6 w-full"
              >
                <Calendar className="h-4 w-4" />
                <span>
                  {lang === "fr"
                    ? "Réserver un appel visio (30 min)"
                    : "Book a 30-min video call"}
                </span>
              </a>

              <div className="mt-6 grid grid-cols-3 gap-2.5 border-t border-[#e4e4e7] pt-5 text-center">
                {HERO_KPIS.map((kpi, idx) => (
                  <div key={idx} className="rounded-[8px] border border-[#e4e4e7] bg-white p-2.5">
                    <div className="font-[family-name:var(--font-outfit)] text-lg font-extrabold text-[#b45309]">
                      {kpi.value}
                    </div>
                    <div className="text-[11px] text-[#52525b]">{t(kpi.label, lang)}</div>
                  </div>
                ))}
              </div>

              {/* Social Links with Real Brand Icons */}
              <div className="mt-6 flex items-center justify-center gap-3 border-t border-[#e4e4e7] pt-5">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="flex h-10 w-10 items-center justify-center rounded-[8px] border border-[#e4e4e7] bg-white text-[#09090b] transition-colors hover:border-[#f59e0b] hover:bg-[#fffbeb]"
                >
                  <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                  </svg>
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-10 w-10 items-center justify-center rounded-[8px] border border-[#e4e4e7] bg-white text-[#0a66c2] transition-colors hover:border-[#f59e0b] hover:bg-[#fffbeb]"
                >
                  <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
