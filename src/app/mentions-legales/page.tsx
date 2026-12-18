"use client";

import Link from "next/link";
import { useLang } from "@/context/LanguageContext";
import { PROFILE, SITE_URL, t } from "@/data/portfolio";
import { PageBanner } from "@/components/PageBanner";

export default function LegalPage() {
  const { lang } = useLang();

  const sections =
    lang === "fr"
      ? [
          {
            title: "1. Éditeur du site & Directeur de publication",
            body: [
              `Le présent site, accessible à l'adresse ${SITE_URL}, est édité par ${PROFILE.fullName}, développeur web, SaaS & mobile indépendant (WordPress, WooCommerce, Next.js, React Native, FlutterFlow et SEO technique), domicilié à ${t(PROFILE.location, "fr")}.`,
              `Directeur de publication : ${PROFILE.fullName}. Contact direct : ${PROFILE.email} | Téléphone : ${PROFILE.phone}.`,
            ],
          },
          {
            title: "2. Hébergement",
            body: [
              "Le site est hébergé sur l'infrastructure cloud de Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis (https://vercel.com).",
              "L'hébergeur assure la continuité de service, la distribution CDN et la sécurisation HTTPS des échanges.",
            ],
          },
          {
            title: "3. Nature des services présentés",
            body: [
              "Ce portfolio présente les réalisations, extensions WordPress, articles techniques et prestations de conseil/développement proposées par Ouéziza SETANGNI auprès des entreprises, agences et entrepreneurs au Bénin, en France et à l'international.",
              "Les informations, délais indicatifs et études de cas publiés sur le site sont fournis à titre informatif et ne constituent pas un devis contractuel. Toute prestation fait l'objet d'un cadrage préalable et d'un accord écrit.",
            ],
          },
          {
            title: "4. Propriété intellectuelle",
            body: [
              "L'ensemble des contenus présents sur ce site (architecture, textes, articles de blog, visuels, captures de projets, code source, logo, et extensions WordPress présentées telles que WooTicket Verif, IA Secure et WP Plongée Sous-Marine) est la propriété exclusive d'Ouéziza SETANGNI ou fait l'objet d'une autorisation d'utilisation.",
              "Toute reproduction, représentation, modification, publication ou adaptation de tout ou partie des éléments du site, quel que soit le moyen ou le procédé utilisé, est interdite sans autorisation écrite préalable.",
              "Les noms de marques, logos clients, plateformes tierces (WordPress, WooCommerce, Next.js, React, Coursera, IBM, Meta, ComeUp, Codeur.com) cités sur le site restent la propriété de leurs détenteurs respectifs.",
            ],
          },
          {
            title: "5. Protection des données personnelles (Confidentialité)",
            body: [
              "Ce site ne collecte aucune donnée personnelle à votre insu et ne comporte pas de formulaire de capture automatisée. Les prises de contact s'effectuent volontairement par e-mail, téléphone, WhatsApp, Calendly ou via les plateformes ComeUp et Codeur.com.",
              "Les informations que vous transmettez lors d'un échange (nom, coordonnées, description de projet) sont utilisées exclusivement pour étudier votre besoin, établir une proposition technique ou assurer le suivi de la prestation.",
              "Aucune donnée n'est vendue, louée ou cédée à des tiers à des fins commerciales. Conformément aux principes applicables en matière de protection des données, vous pouvez demander l'accès, la rectification ou la suppression de vos échanges à tout moment en écrivant à " +
                PROFILE.email +
                ".",
            ],
          },
          {
            title: "6. Cookies & stockage local",
            body: [
              "Ce portfolio n'utilise aucun cookie publicitaire ni traceur de ciblage marketing.",
              "Seule une préférence technique de langue (français ou anglais, clé « ouez_lang ») peut être enregistrée dans le stockage local (localStorage) de votre navigateur afin de conserver votre choix d'affichage d'une page à l'autre.",
            ],
          },
          {
            title: "7. Liens hypertextes & services tiers",
            body: [
              "Le site contient des liens vers des plateformes externes (GitHub, LinkedIn, Calendly, WhatsApp, ComeUp, Codeur.com, Coursera et sites clients réalisés). Ouéziza SETANGNI n'exerce aucun contrôle sur le contenu ou les politiques de confidentialité de ces sites tiers et ne saurait être tenu responsable de leur fonctionnement.",
            ],
          },
          {
            title: "8. Responsabilité & disponibilité",
            body: [
              "Ouéziza SETANGNI s'efforce d'assurer l'exactitude et la mise à jour régulière des informations diffusées sur le site, ainsi que son accessibilité continue. Toutefois, des interruptions ponctuelles pour maintenance ou mise à jour technique peuvent survenir.",
            ],
          },
          {
            title: "9. Droit applicable & contact",
            body: [
              "Les présentes mentions légales sont régies par le droit applicable au lieu d'établissement de l'éditeur (République du Bénin), sans préjudice des dispositions impératives éventuellement applicables au client.",
              `Pour toute question relative aux présentes mentions légales, vous pouvez écrire à ${PROFILE.email}.`,
            ],
          },
        ]
      : [
          {
            title: "1. Website Publisher & Publication Director",
            body: [
              `This website, accessible at ${SITE_URL}, is published by ${PROFILE.fullName}, an independent web, SaaS & mobile developer (WordPress, WooCommerce, Next.js, React Native, FlutterFlow, and technical SEO) based in ${t(PROFILE.location, "en")}.`,
              `Publication Director: ${PROFILE.fullName}. Direct contact: ${PROFILE.email} | Phone: ${PROFILE.phone}.`,
            ],
          },
          {
            title: "2. Hosting",
            body: [
              "The website is hosted on the cloud infrastructure of Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, United States (https://vercel.com).",
              "The hosting provider ensures service availability, global CDN delivery, and HTTPS encryption.",
            ],
          },
          {
            title: "3. Scope of Services",
            body: [
              "This portfolio showcases projects, WordPress plugins, technical articles, and consulting/engineering services offered by Ouéziza SETANGNI to businesses, agencies, and founders in Benin, France, and worldwide.",
              "Information, indicative timelines, and case studies published on this site are provided for informational purposes and do not constitute a binding quote. Every engagement is subject to prior scoping and written agreement.",
            ],
          },
          {
            title: "4. Intellectual Property",
            body: [
              "All content on this site (architecture, copy, blog articles, visuals, project previews, source code, logo, and featured WordPress plugins such as WooTicket Verif, IA Secure, and WP Scuba Diving Reservation) is the exclusive property of Ouéziza SETANGNI or used under license.",
              "Any reproduction, distribution, modification, or adaptation of any part of this website without prior written consent is prohibited.",
              "Third-party trademarks, client logos, and platform names (WordPress, WooCommerce, Next.js, React, Coursera, IBM, Meta, ComeUp, Codeur.com) remain the property of their respective owners.",
            ],
          },
          {
            title: "5. Personal Data & Privacy Policy",
            body: [
              "This website does not collect personal data covertly and does not embed automated lead-capture forms. All inquiries are initiated voluntarily via email, phone, WhatsApp, Calendly, ComeUp, or Codeur.com.",
              "Information you share during an inquiry (name, contact details, project brief) is used strictly to evaluate your request, prepare a technical proposal, or deliver agreed services.",
              `No data is sold, rented, or shared with third parties for marketing purposes. You may request access, correction, or deletion of your correspondence at any time by writing to ${PROFILE.email}.`,
            ],
          },
          {
            title: "6. Cookies & Local Storage",
            body: [
              "This portfolio uses zero advertising cookies and zero third-party marketing trackers.",
              "Only a technical language preference (French or English, key 'ouez_lang') may be stored in your browser's localStorage to preserve your selected language across pages.",
            ],
          },
          {
            title: "7. External Links & Third-Party Platforms",
            body: [
              "This site links to external platforms (GitHub, LinkedIn, Calendly, WhatsApp, ComeUp, Codeur.com, Coursera, and live client websites). Ouéziza SETANGNI has no control over the content or privacy practices of external sites and assumes no liability for them.",
            ],
          },
          {
            title: "8. Liability & Availability",
            body: [
              "Ouéziza SETANGNI strives to keep all published information accurate and the website continuously accessible, though brief maintenance windows may occasionally occur.",
            ],
          },
          {
            title: "9. Governing Law & Contact",
            body: [
              "These legal notices are governed by the laws applicable at the publisher's place of establishment (Republic of Benin), without prejudice to mandatory consumer or client protections where applicable.",
              `For any legal inquiry, please contact ${PROFILE.email}.`,
            ],
          },
        ];

  return (
    <>
      <PageBanner
        title={lang === "fr" ? "Mentions légales" : "Legal Notices"}
        subtitle={
          lang === "fr"
            ? "Informations légales, hébergement, propriété intellectuelle et politique de confidentialité."
            : "Legal information, hosting, intellectual property, and privacy policy."
        }
        breadcrumbs={[{ label: lang === "fr" ? "Mentions légales" : "Legal Notices" }]}
      />

      <section className="bg-white py-14 md:py-20">
        <div className="mx-auto max-w-[900px] px-5 md:px-8">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-[#e4e4e7] pb-4 text-xs font-medium text-[#52525b]">
            <span>
              {lang === "fr"
                ? "Dernière mise à jour : Décembre 2026"
                : "Last updated: December 2026"}
            </span>
            <Link href="/contact" className="font-semibold text-[#b45309] hover:underline">
              {lang === "fr" ? "Contacter l'éditeur →" : "Contact publisher →"}
            </Link>
          </div>

          <div className="space-y-6">
            {sections.map((sec) => (
              <div
                key={sec.title}
                className="rounded-[12px] border border-[#e4e4e7] bg-[#faf9f6] p-6 sm:p-7"
              >
                <h2 className="text-lg font-bold text-[#09090b] sm:text-xl">
                  {sec.title}
                </h2>
                <div className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#52525b] sm:text-[15px]">
                  {sec.body.map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
