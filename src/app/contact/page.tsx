"use client";

import React, { useState } from "react";
import {
  Calendar,
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  CheckCircle2,
  ExternalLink,
  Star,
  Send,
} from "lucide-react";
import { useLang } from "@/context/LanguageContext";
import { HERO_KPIS, PROFILE, t } from "@/data/portfolio";
import { PageBanner } from "@/components/PageBanner";

export default function ContactPage() {
  const { lang } = useLang();
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [website, setWebsite] = useState("");
  const [need, setNeed] = useState("wordpress");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <PageBanner
        title={lang === "fr" ? "Contactez-moi" : "Contact me"}
        subtitle={
          lang === "fr"
            ? "Parlons de votre projet web, mobile ou SEO et définissons la meilleure approche."
            : "Let's discuss your web, mobile, or SEO project and define the best approach."
        }
        breadcrumbs={[{ label: "Contact" }]}
      />

      <section className="bg-white py-16 md:py-22">
        <div className="mx-auto grid max-w-[1200px] items-start gap-12 px-5 md:px-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="section-kicker">
              {lang === "fr" ? "Formulaire" : "Brief"}
            </span>
            <h2 className="text-2xl font-bold text-[#09090b] sm:text-3xl">
              {lang === "fr" ? "On reste en contact ?" : "Let's get in touch"}
            </h2>
            <p className="mt-2 text-sm text-[#52525b]">
              {lang === "fr"
                ? "Décrivez brièvement votre besoin ci-dessous ou réservez directement un créneau de 30 minutes."
                : "Share a few details about your project below or book a 30-minute discovery call directly."}
            </p>

            {submitted ? (
              <div className="mt-8 rounded-[12px] border border-[#fde68a] bg-[#fffbeb] p-7">
                <div className="flex items-center gap-2.5 text-lg font-bold text-[#09090b]">
                  <CheckCircle2 className="h-6 w-6 text-[#b45309]" />
                  <span>
                    {lang === "fr"
                      ? "Message prêt à être envoyé !"
                      : "Message ready to send!"}
                  </span>
                </div>
                <p className="mt-2 text-sm text-[#52525b]">
                  {lang === "fr"
                    ? `Merci ${name || ""}. Pour un traitement immédiat, vous pouvez également ouvrir votre messagerie ou m'écrire sur WhatsApp.`
                    : `Thank you ${name || ""}. For immediate delivery, you can also send via your email client or reach out on WhatsApp.`}
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <a
                    href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(
                      `[Portfolio] ${need} - ${name}`
                    )}&body=${encodeURIComponent(
                      `Nom: ${name}\nEmail: ${email}\nTéléphone: ${phone}\nSite: ${website}\nBesoin: ${need}\n\n${message}`
                    )}`}
                    className="yu-btn-primary"
                  >
                    <Mail className="h-4 w-4" />
                    <span>
                      {lang === "fr" ? "Envoyer par e-mail" : "Send via email"}
                    </span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="yu-btn-secondary"
                  >
                    {lang === "fr" ? "Modifier le message" : "Edit message"}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-[#09090b]">
                      {lang === "fr" ? "Nom complet *" : "Full name *"}
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ex: Jean Dupont"
                      className="w-full rounded-[8px] border border-[#e4e4e7] bg-[#faf9f6] px-4 py-2.5 text-sm text-[#09090b] focus:border-[#f59e0b] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-[#09090b]">
                      {lang === "fr" ? "Adresse e-mail *" : "Email address *"}
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="nom@entreprise.com"
                      className="w-full rounded-[8px] border border-[#e4e4e7] bg-[#faf9f6] px-4 py-2.5 text-sm text-[#09090b] focus:border-[#f59e0b] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-[#09090b]">
                      {lang === "fr" ? "Téléphone" : "Phone"}
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+229 ..."
                      className="w-full rounded-[8px] border border-[#e4e4e7] bg-[#faf9f6] px-4 py-2.5 text-sm text-[#09090b] focus:border-[#f59e0b] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-[#09090b]">
                      {lang === "fr" ? "Site web actuel (optionnel)" : "Current website (optional)"}
                    </label>
                    <input
                      type="url"
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                      placeholder="https://..."
                      className="w-full rounded-[8px] border border-[#e4e4e7] bg-[#faf9f6] px-4 py-2.5 text-sm text-[#09090b] focus:border-[#f59e0b] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-[#09090b]">
                    {lang === "fr" ? "Votre besoin principal" : "Primary need"}
                  </label>
                  <select
                    value={need}
                    onChange={(e) => setNeed(e.target.value)}
                    className="w-full rounded-[8px] border border-[#e4e4e7] bg-[#faf9f6] px-4 py-2.5 text-sm text-[#09090b] focus:border-[#f59e0b] focus:bg-white focus:outline-none"
                  >
                    <option value="wordpress">
                      {lang === "fr"
                        ? "Site WordPress / Boutique WooCommerce"
                        : "WordPress Website / WooCommerce Store"}
                    </option>
                    <option value="saas">
                      {lang === "fr"
                        ? "Développement de plateforme SaaS sur mesure"
                        : "Custom SaaS Platform Development"}
                    </option>
                    <option value="nextjs">
                      {lang === "fr"
                        ? "Application Web Next.js / React"
                        : "Next.js / React Web Application"}
                    </option>
                    <option value="mobile">
                      {lang === "fr"
                        ? "Application Mobile (React Native / FlutterFlow)"
                        : "Mobile App (React Native / FlutterFlow)"}
                    </option>
                    <option value="seo">
                      {lang === "fr"
                        ? "Audit SEO & Optimisation des performances"
                        : "SEO Audit & Performance Optimization"}
                    </option>
                    <option value="plugin">
                      {lang === "fr"
                        ? "Plugin WordPress sur mesure"
                        : "Custom WordPress Plugin"}
                    </option>
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-[#09090b]">
                    {lang === "fr" ? "Votre message *" : "Your message *"}
                  </label>
                  <textarea
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={
                      lang === "fr"
                        ? "Décrivez votre projet, vos délais souhaités et vos objectifs..."
                        : "Describe your project, timeline, and goals..."
                    }
                    className="w-full rounded-[8px] border border-[#e4e4e7] bg-[#faf9f6] px-4 py-3 text-sm text-[#09090b] focus:border-[#f59e0b] focus:bg-white focus:outline-none"
                  />
                </div>

                <button type="submit" className="yu-btn-primary">
                  <Send className="h-4 w-4" />
                  <span>
                    {lang === "fr" ? "Envoyer ma demande" : "Send my inquiry"}
                  </span>
                </button>
              </form>
            )}
          </div>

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
                    WordPress • Next.js • Mobile • SEO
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

              <div className="mt-6 space-y-3 border-t border-[#e4e4e7] pt-5 text-sm">
                <a
                  href={PROFILE.phoneHref}
                  className="flex items-center gap-3 text-[#09090b] hover:text-[#b45309]"
                >
                  <Phone className="h-4 w-4 text-[#b45309]" />
                  <span>{PROFILE.phone}</span>
                </a>
                <a
                  href={PROFILE.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-[#09090b] hover:text-[#b45309]"
                >
                  <MessageCircle className="h-4 w-4 text-[#25d366]" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex items-center gap-3 text-[#09090b] hover:text-[#b45309]"
                >
                  <Mail className="h-4 w-4 text-[#b45309]" />
                  <span>{PROFILE.email}</span>
                </a>
                <div className="flex items-center gap-3 text-[#52525b]">
                  <MapPin className="h-4 w-4 text-[#b45309]" />
                  <span>{t(PROFILE.location, lang)}</span>
                </div>
              </div>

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

              <div className="mt-6 border-t border-[#e4e4e7] pt-5">
                <div className="text-xs font-semibold uppercase tracking-wider text-[#52525b]">
                  {lang === "fr" ? "Plateformes de freelance" : "Freelance platforms"}
                </div>
                <div className="mt-3 space-y-2">
                  {PROFILE.freelancePlatforms.map((platform) => (
                    <a
                      key={platform.name}
                      href={platform.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-[8px] border border-[#e4e4e7] bg-white px-3 py-2 text-xs font-semibold text-[#09090b] hover:border-[#f59e0b]"
                    >
                      <span>{platform.name}</span>
                      <ExternalLink className="h-3.5 w-3.5 text-[#52525b]" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
