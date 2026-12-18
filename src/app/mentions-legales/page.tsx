"use client";

import { useLang } from "@/context/LanguageContext";
import { PROFILE, t } from "@/data/portfolio";
import { PageBanner } from "@/components/PageBanner";

export default function LegalPage() {
  const { lang } = useLang();

  return (
    <>
      <PageBanner
        title={lang === "fr" ? "Mentions légales" : "Legal Notices"}
        breadcrumbs={[{ label: lang === "fr" ? "Mentions légales" : "Legal Notices" }]}
      />

      <section className="bg-white py-14 md:py-20">
        <div className="mx-auto max-w-[820px] space-y-8 px-5 md:px-8">
          <div>
            <h2 className="text-xl font-bold text-[#09090b]">
              {lang === "fr" ? "1. Éditeur du site" : "1. Website Publisher"}
            </h2>
            <p className="mt-2 text-sm text-[#52525b]">
              {PROFILE.fullName} — {t(PROFILE.location, lang)}
              <br />
              Email : {PROFILE.email}
              <br />
              {lang === "fr" ? "Téléphone" : "Phone"} : {PROFILE.phone}
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#09090b]">
              {lang === "fr" ? "2. Propriété intellectuelle" : "2. Intellectual Property"}
            </h2>
            <p className="mt-2 text-sm text-[#52525b]">
              {lang === "fr"
                ? "L'ensemble des contenus présents sur ce portfolio (textes, visuels, code source, plugins présentés) est protégé par le droit d'auteur. Toute reproduction sans autorisation préalable est interdite."
                : "All content on this portfolio (copy, visuals, source code, featured plugins) is protected by copyright. Any reproduction without prior permission is prohibited."}
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#09090b]">
              {lang === "fr" ? "3. Données personnelles" : "3. Personal Data"}
            </h2>
            <p className="mt-2 text-sm text-[#52525b]">
              {lang === "fr"
                ? "Les informations recueillies via le formulaire de contact sont utilisées uniquement pour répondre à votre demande de projet et ne sont jamais cédées à des tiers."
                : "Information submitted through the contact form is used solely to respond to your project inquiry and is never shared with third parties."}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
