import { CERTIFICATIONS, FAQS, PROFILE } from "@/data/portfolio";

const BASE_URL = "https://oueziza.vercel.app";

export function GlobalJsonLd() {
  const personAndService = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${BASE_URL}/#person`,
        name: PROFILE.fullName,
        alternateName: PROFILE.name,
        url: BASE_URL,
        image: `${BASE_URL}${PROFILE.photoPrimary}`,
        jobTitle: "Expert Web, SaaS & Mobile — WordPress, Next.js et SEO",
        description:
          "Expert en développement WordPress, WooCommerce, plateformes SaaS (Next.js / React), applications mobiles (React Native / FlutterFlow) et SEO technique avec plus de 9 ans d'expérience et 400+ projets livrés.",
        email: `mailto:${PROFILE.email}`,
        telephone: PROFILE.phone,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Cotonou",
          addressCountry: "BJ",
        },
        sameAs: [
          PROFILE.github,
          PROFILE.linkedin,
          ...PROFILE.freelancePlatforms.map((p) => p.url),
        ],
        knowsAbout: [
          "WordPress",
          "WooCommerce",
          "SaaS Development",
          "Next.js",
          "React.js",
          "TypeScript",
          "React Native",
          "FlutterFlow",
          "Technical SEO",
          "Core Web Vitals",
          "Node.js",
        ],
        hasCredential: CERTIFICATIONS.map((c) => ({
          "@type": "EducationalOccupationalCredential",
          name: c.title.fr,
          credentialCategory: "certificate",
          recognizedBy: {
            "@type": "Organization",
            name: c.issuer,
          },
          url: c.url,
        })),
      },
      {
        "@type": "ProfessionalService",
        "@id": `${BASE_URL}/#service`,
        name: `${PROFILE.name} — Développement Web, SaaS, Mobile & SEO`,
        url: BASE_URL,
        image: `${BASE_URL}${PROFILE.photoPrimary}`,
        telephone: PROFILE.phone,
        email: PROFILE.email,
        priceRange: "$$",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Cotonou",
          addressCountry: "BJ",
        },
        areaServed: [
          { "@type": "Country", name: "Benin" },
          { "@type": "Country", name: "France" },
          { "@type": "Place", name: "Worldwide" },
        ],
        provider: { "@id": `${BASE_URL}/#person` },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(personAndService) }}
    />
  );
}

export function FaqJsonLd() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((item) => ({
      "@type": "Question",
      name: item.q.fr,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a.fr,
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
    />
  );
}
