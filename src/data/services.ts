import type { LocalizedText } from "./portfolio";

export interface ServiceItem {
  slug: string;
  categorySlug: "wordpress" | "developpement" | "mobile" | "seo";
  kicker: LocalizedText;
  title: LocalizedText;
  shortDesc: LocalizedText;
  heroSubtitle: LocalizedText;
  overview: LocalizedText;
  detailedSections: {
    heading: LocalizedText;
    body: LocalizedText;
  }[];
  useCases: { fr: string[]; en: string[] };
  deliverables: { fr: string[]; en: string[] };
  benefits: { title: LocalizedText; desc: LocalizedText }[];
  faqs: { q: LocalizedText; a: LocalizedText }[];
  tags: string[];
}

export const SERVICES: ServiceItem[] = [
  {
    slug: "wordpress-woocommerce",
    categorySlug: "wordpress",
    kicker: { fr: "CMS & E-commerce", en: "CMS & E-commerce" },
    title: {
      fr: "Développement WordPress & WooCommerce",
      en: "WordPress & WooCommerce Development",
    },
    shortDesc: {
      fr: "Sites vitrines, plateformes métier, boutiques WooCommerce et plugins PHP sur mesure optimisés pour la performance.",
      en: "Corporate sites, business platforms, WooCommerce stores, and custom PHP plugins built for speed.",
    },
    heroSubtitle: {
      fr: "Des sites WordPress rapides, sécurisés et faciles à administrer, pensés pour convertir vos visiteurs en clients.",
      en: "Fast, secure, and easy-to-manage WordPress websites engineered to convert visitors into customers.",
    },
    overview: {
      fr: "Avec plus de 400 sites livrés et refondus depuis 2018 (en agence comme en freelance), je maîtrise l'ensemble de l'écosystème WordPress : thèmes sur mesure, Elementor avancé, WooCommerce complexe, et développement d'extensions PHP dédiées.",
      en: "With over 400 websites delivered and redesigned since 2018, I master the full WordPress ecosystem: custom themes, advanced Elementor, complex WooCommerce, and bespoke PHP plugin development.",
    },
    detailedSections: [
      {
        heading: {
          fr: "Une architecture WordPress propre, rapide et sans surcharge",
          en: "Clean, Fast WordPress Architecture Without Bloat",
        },
        body: {
          fr: "Un site WordPress lent ou instable vient presque toujours d'un empilement de thèmes lourds et d'extensions mal codées. Je conçois des sites légers avec une hiérarchie HTML sémantique, des images WebP optimisées, une mise en cache serveur maîtrisée et un back-office épuré pour que vos équipes publient en toute autonomie.",
          en: "Slow, fragile WordPress sites almost always stem from bloated themes and poorly coded plugins. I build lean websites with semantic HTML, optimized WebP assets, server-level caching, and a clean admin dashboard so your team can publish effortlessly.",
        },
      },
      {
        heading: {
          fr: "Boutiques WooCommerce taillées pour la conversion et l'encaissement",
          en: "WooCommerce Stores Engineered for Conversion and Payments",
        },
        body: {
          fr: "Du catalogue multi-variantes au tunnel de commande simplifié, j'optimise chaque étape de votre boutique WooCommerce : filtres produits instantanés, intégration des passerelles de paiement (Stripe, PayPal, Mobile Money), facturation automatisée, gestion des stocks et relance panier.",
          en: "From multi-variant catalogs to streamlined checkouts, I optimize every step of your WooCommerce store: instant product filters, payment gateways (Stripe, PayPal, Mobile Money), automated invoicing, stock management, and cart recovery.",
        },
      },
      {
        heading: {
          fr: "Développement de plugins PHP sur mesure & sécurisation",
          en: "Custom PHP Plugin Development & Security Hardening",
        },
        body: {
          fr: "Lorsque les extensions du marché ne répondent pas à votre processus métier, je développe des plugins WordPress/WooCommerce dédiés (billetterie QR Code, moteurs de réservation, connecteurs API, sécurité IA) tout en durcissant votre installation contre les intrusions.",
          en: "When off-the-shelf plugins fall short, I engineer custom WordPress/WooCommerce plugins (QR ticketing, booking engines, API connectors, AI security) while hardening your installation against attacks.",
        },
      },
    ],
    useCases: {
      fr: [
        "Création ou refonte complète de site vitrine corporate orienté génération de leads B2B",
        "Lancement de boutique WooCommerce avec paiement carte bancaire et Mobile Money",
        "Migration et refonte WordPress sans perte de positionnement SEO (plan 301 complet)",
        "Développement d'extensions PHP sur mesure connectées à votre CRM ou ERP",
      ],
      en: [
        "Corporate showcase creation or redesign focused on B2B lead generation",
        "WooCommerce store launch with card and Mobile Money payment gateways",
        "WordPress redesign and migration with zero SEO ranking loss (full 301 plan)",
        "Custom PHP plugin development connected to your CRM or ERP",
      ],
    },
    deliverables: {
      fr: [
        "Création ou refonte complète de site vitrine, corporate ou institutionnel",
        "Boutiques WooCommerce avec paiement en ligne, livraison & gestion de stocks",
        "Développement de plugins WordPress sur mesure (sécurité, réservation, billetterie)",
        "Nettoyage, durcissement sécurité (2FA, pare-feu, sauvegardes) et maintenance",
        "Migration et refonte SEO-safe avec redirections 301 et préservation des URLs",
        "Optimisation Core Web Vitals (images WebP, cache, nettoyage scripts) et formation admin",
      ],
      en: [
        "Complete corporate, institutional, or showcase website creation or redesign",
        "WooCommerce stores with online payments, shipping & inventory management",
        "Custom WordPress plugin development (security, booking, ticketing)",
        "Cleanup, security hardening (2FA, firewall, backups), and maintenance",
        "SEO-safe migrations with 301 redirects and URL preservation",
        "Core Web Vitals tuning (WebP, caching, asset pruning) and admin training",
      ],
    },
    benefits: [
      {
        title: { fr: "Autonomie totale", en: "Full Autonomy" },
        desc: {
          fr: "Une interface d'administration claire pour gérer vos pages, produits et articles sans dépendance technique.",
          en: "A clean admin dashboard to manage pages, products, and posts without technical bottlenecks.",
        },
      },
      {
        title: { fr: "Vitesse maîtrisée (90+)", en: "Engineered Speed (90+)" },
        desc: {
          fr: "Code allégé, images WebP, cache serveur et optimisation des scripts pour des chargements sous la seconde.",
          en: "Lean code, WebP assets, server caching, and script optimization for sub-second loads.",
        },
      },
      {
        title: { fr: "SEO natif prêt pour Google", en: "Google-Ready SEO" },
        desc: {
          fr: "Balisage H1/H2 propre, sitemap XML, données structurées et URLs optimisées dès la mise en ligne.",
          en: "Clean H1/H2 hierarchy, XML sitemaps, structured data, and optimized URLs from day one.",
        },
      },
      {
        title: { fr: "Sécurité renforcée", en: "Hardened Security" },
        desc: {
          fr: "Protection contre les attaques courantes, sauvegardes automatisées et code conforme aux standards WordPress.",
          en: "Protection against common threats, automated backups, and WordPress coding standards compliance.",
        },
      },
    ],
    faqs: [
      {
        q: {
          fr: "Quel est le délai pour créer ou refondre un site WordPress ?",
          en: "How long does a WordPress build or redesign take?",
        },
        a: {
          fr: "Un site vitrine sur mesure est généralement livré en 2 à 3 semaines. Une boutique WooCommerce complète ou un projet avec plugin dédié demande 4 à 6 semaines.",
          en: "A custom showcase site typically ships in 2–3 weeks. A full WooCommerce store or custom plugin project takes 4–6 weeks.",
        },
      },
      {
        q: {
          fr: "Vais-je perdre mon référencement Google lors d'une refonte ?",
          en: "Will I lose my Google rankings during a redesign?",
        },
        a: {
          fr: "Non : chaque refonte inclut une cartographie complète des URLs existantes, des redirections 301 propres et la préservation de vos balises SEO stratégiques.",
          en: "No: every redesign includes a full URL inventory, clean 301 redirects, and preservation of your key SEO metadata.",
        },
      },
      {
        q: {
          fr: "Pourrai-je modifier mes textes et produits moi-même ?",
          en: "Will I be able to edit pages and products myself?",
        },
        a: {
          fr: "Oui, à 100 %. Je vous forme à la prise en main de votre tableau de bord et vous livre une interface claire pour gérer vos contenus en autonomie.",
          en: "Yes, 100%. I train you on your dashboard and hand over a clean interface for full editorial autonomy.",
        },
      },
    ],
    tags: ["WordPress", "WooCommerce", "PHP", "Elementor", "Plugins"],
  },
  {
    slug: "nextjs-react",
    categorySlug: "developpement",
    kicker: { fr: "SaaS & Applications Web", en: "SaaS & Web Applications" },
    title: {
      fr: "Développement SaaS, Next.js & React",
      en: "SaaS, Next.js & React Development",
    },
    shortDesc: {
      fr: "Conception de plateformes SaaS sur mesure, dashboards analytiques, gestion d'abonnements et architectures Headless CMS.",
      en: "Custom SaaS platforms, analytics dashboards, subscription workflows, and Headless CMS architectures.",
    },
    heroSubtitle: {
      fr: "Des plateformes SaaS et applications web scalables, sécurisées et ultra-réactives grâce à Next.js, React.js et TypeScript.",
      en: "Scalable, secure, ultra-responsive SaaS platforms and web applications powered by Next.js, React.js, and TypeScript.",
    },
    overview: {
      fr: "Du MVP au produit SaaS en production, je conçois des plateformes métier complètes : authentification, rôles utilisateurs, tableaux de bord analytiques, facturation/abonnements et API robustes avec Next.js, React, Node.js et TypeScript.",
      en: "From MVP to production SaaS, I engineer complete web platforms: authentication, role-based access, analytics dashboards, subscription billing, and robust APIs with Next.js, React, Node.js, and TypeScript.",
    },
    detailedSections: [
      {
        heading: {
          fr: "De l'idée au MVP SaaS en production, sans dette technique",
          en: "From Idea to Production SaaS MVP Without Technical Debt",
        },
        body: {
          fr: "Lancer un SaaS demande d'aller vite sans sacrifier la fiabilité. Je structure votre application avec Next.js App Router, React et TypeScript : authentification sécurisée, gestion des organisations multi-tenant, contrôle d'accès par rôles (RBAC) et base PostgreSQL isolée.",
          en: "Launching a SaaS requires moving fast without sacrificing reliability. I architect your app with Next.js App Router, React, and TypeScript: secure auth, multi-tenant organizations, RBAC, and isolated PostgreSQL storage.",
        },
      },
      {
        heading: {
          fr: "Monétisation, abonnements Stripe & tableaux de bord analytiques",
          en: "Monetization, Stripe Subscriptions & Analytics Dashboards",
        },
        body: {
          fr: "J'intègre vos tunnels d'abonnement récurrents (essais gratuits, paliers tarifaires, webhooks Stripe vérifiés, portail client PDF) ainsi que des dashboards interactifs clairs pour permettre à vos utilisateurs de piloter leurs données en temps réel.",
          en: "I implement recurring subscription flows (free trials, tiered plans, verified Stripe webhooks, PDF billing portal) alongside crisp interactive dashboards for real-time user insights.",
        },
      },
      {
        heading: {
          fr: "Rendu serveur (SSR/SSG) et SEO natif pour acquérir vos utilisateurs",
          en: "Server Rendering (SSR/SSG) & Native SEO for Organic Acquisition",
        },
        body: {
          fr: "Vos pages publiques, landing pages et articles de blog sont générés côté serveur pour une indexation immédiate sur Google et des temps de réponse sous la seconde, vous permettant d'acquérir des abonnés SaaS de façon organique.",
          en: "Your public landing pages and blog posts are server-rendered for instant Google indexing and sub-second loads, helping you acquire SaaS subscribers organically.",
        },
      },
    ],
    useCases: {
      fr: [
        "Création d'un MVP SaaS B2B ou B2C complet en 4 à 8 semaines",
        "Portail client sécurisé, plateforme de gestion scolaire, comptable ou immobilière",
        "Refonte d'une application React lente vers Next.js App Router (SSR + SEO)",
        "Architecture Headless CMS (WordPress API + Next.js) ultra-rapide",
      ],
      en: [
        "Complete B2B or B2C SaaS MVP build in 4 to 8 weeks",
        "Secure client portals, school/accounting/real-estate management platforms",
        "Migrating a slow React SPA to Next.js App Router (SSR + SEO)",
        "Ultra-fast Headless CMS architecture (WordPress API + Next.js)",
      ],
    },
    deliverables: {
      fr: [
        "Architecture SaaS complète (multi-utilisateurs, rôles, espaces clients isolés)",
        "Dashboards analytiques et interfaces métier en Next.js, React & TypeScript",
        "Intégration d'API REST / GraphQL, webhooks et paiements/abonnements Stripe",
        "Design system moderne, accessible et responsive avec Tailwind CSS",
        "SEO technique natif (SSR/SSG, sitemap dynamique, métadonnées, JSON-LD)",
        "Déploiement CI/CD cloud sur Vercel avec monitoring et documentation",
      ],
      en: [
        "Full SaaS architecture (multi-user, roles, isolated client portals)",
        "Analytics dashboards & business UIs in Next.js, React & TypeScript",
        "REST / GraphQL APIs, webhooks, and Stripe subscription integrations",
        "Modern, accessible, responsive design system with Tailwind CSS",
        "Native technical SEO (SSR/SSG, dynamic sitemaps, metadata, JSON-LD)",
        "Cloud CI/CD deployment on Vercel with monitoring and documentation",
      ],
    },
    benefits: [
      {
        title: { fr: "SEO natif", en: "Native SEO" },
        desc: {
          fr: "Rendu côté serveur et génération statique pour une indexation immédiate par Google.",
          en: "Server-side rendering and static generation for instant Google indexing.",
        },
      },
      {
        title: { fr: "Code typé & durable", en: "Typed & Maintainable" },
        desc: {
          fr: "Architecture modulaire TypeScript pensée pour évoluer sereinement avec votre entreprise.",
          en: "Modular TypeScript architecture built to scale cleanly with your business.",
        },
      },
      {
        title: { fr: "Time-to-market maîtrisé", en: "Fast Time-to-Market" },
        desc: {
          fr: "Itérations hebdomadaires visibles sur environnement de préproduction dès la première semaine.",
          en: "Weekly visible iterations on staging from week one.",
        },
      },
      {
        title: { fr: "Sécurité bout en bout", en: "End-to-End Security" },
        desc: {
          fr: "Validation stricte des entrées serveur, isolation des données et gestion propre des sessions.",
          en: "Strict server input validation, tenant data isolation, and hardened session handling.",
        },
      },
    ],
    faqs: [
      {
        q: {
          fr: "Combien de temps faut-il pour lancer un MVP SaaS ?",
          en: "How long does it take to launch a SaaS MVP?",
        },
        a: {
          fr: "Un MVP fonctionnel avec authentification, tableau de bord et paiement par abonnement est généralement prêt en 4 à 8 semaines selon la complexité métier.",
          en: "A functional MVP with auth, dashboard, and subscription billing typically takes 4–8 weeks depending on scope.",
        },
      },
      {
        q: {
          fr: "Le code source m'appartient-il intégralement ?",
          en: "Do I own 100% of the source code?",
        },
        a: {
          fr: "Oui, absolument. Le dépôt Git, l'architecture et l'ensemble du code TypeScript/Next.js vous appartiennent sans aucun verrouillage.",
          en: "Yes, 100%. The Git repository and entire TypeScript/Next.js codebase belong to you with zero lock-in.",
        },
      },
      {
        q: {
          fr: "Pouvez-vous reprendre ou optimiser une app Next.js / React existante ?",
          en: "Can you audit or scale an existing Next.js / React app?",
        },
        a: {
          fr: "Oui, j'interviens régulièrement sur des bases de code existantes pour corriger les goulots d'étranglement, améliorer le SEO et ajouter de nouvelles fonctionnalités.",
          en: "Yes, I regularly step into existing codebases to fix bottlenecks, boost SEO, and ship new features.",
        },
      },
    ],
    tags: ["SaaS", "Next.js", "React.js", "TypeScript", "Node.js"],
  },
  {
    slug: "mobile-react-native-flutterflow",
    categorySlug: "mobile",
    kicker: { fr: "Applications Mobiles", en: "Mobile Applications" },
    title: {
      fr: "Développement Mobile React Native & FlutterFlow",
      en: "Mobile Development: React Native & FlutterFlow",
    },
    shortDesc: {
      fr: "Applications Android et iOS performantes : billetterie électronique, QR code, réservation et suivi terrain.",
      en: "High-performance Android & iOS apps: e-ticketing, QR scanning, booking, and field tools.",
    },
    heroSubtitle: {
      fr: "Transformez votre service en application mobile fluide sur Android et iOS, du prototype au déploiement.",
      en: "Turn your service into a smooth Android and iOS mobile app, from prototype to store release.",
    },
    overview: {
      fr: "J'accompagne les porteurs de projets et entreprises dans la création d'applications mobiles pragmatiques et rapides à déployer, aussi bien en React Native qu'en FlutterFlow / Dart selon vos contraintes de délai et d'évolution.",
      en: "I help founders and businesses build pragmatic mobile apps quickly, using React Native or FlutterFlow / Dart depending on your timeline and roadmap.",
    },
    detailedSections: [
      {
        heading: {
          fr: "React Native ou Flutter / FlutterFlow : la bonne technologie pour votre projet",
          en: "React Native or Flutter / FlutterFlow: The Right Stack for Your Goals",
        },
        body: {
          fr: "Si votre produit web est déjà en React/Next.js, React Native permet de mutualiser la logique métier et les types TypeScript. Si vous privilégiez une livraison rapide d'interface sur mesure avec animations fluides, FlutterFlow et Dart permettent de passer du concept à l'application testable en quelques semaines.",
          en: "If your web product uses React/Next.js, React Native shares business logic and TypeScript types. If you prioritize rapid custom UI delivery with smooth animations, FlutterFlow and Dart take you from concept to testable app in weeks.",
        },
      },
      {
        heading: {
          fr: "Applications connectées à votre WordPress, WooCommerce ou SaaS",
          en: "Apps Connected to Your WordPress, WooCommerce, or SaaS Backend",
        },
        body: {
          fr: "Votre application mobile communique en temps réel avec votre back-office existant via API REST sécurisées (JWT/OAuth) : synchronisation des commandes, scan de billets QR Code (comme E-ticket BJVERIF), notifications push ciblées et tableaux de bord terrain.",
          en: "Your mobile app syncs in real time with your existing backend via secured REST APIs (JWT/OAuth): order sync, QR ticket scanning (like E-ticket BJVERIF), targeted push notifications, and field dashboards.",
        },
      },
      {
        heading: {
          fr: "Fluidité 60 FPS & accompagnement complet jusqu'aux Stores",
          en: "60 FPS Smoothness & End-to-End Store Release Support",
        },
        body: {
          fr: "Je veille à la fluidité tactile sur les smartphones d'entrée comme de haut de gamme, au stockage sécurisé des sessions et à la préparation complète des fiches Google Play Store et App Store pour éviter tout rejet.",
          en: "I optimize touch smoothness across entry-level and flagship devices, secure token storage, and handle Google Play & App Store submission checklists to prevent review rejections.",
        },
      },
    ],
    useCases: {
      fr: [
        "Application mobile de billetterie électronique et contrôle d'accès QR Code",
        "App compagnon pour boutique WooCommerce ou plateforme SaaS existante",
        "Application de réservation, livraison ou suivi d'équipes sur le terrain",
        "MVP mobile Android & iOS rapide à tester auprès de vos premiers utilisateurs",
      ],
      en: [
        "E-ticketing mobile app with real-time QR code gate validation",
        "Companion mobile app for an existing WooCommerce store or SaaS",
        "Booking, delivery, or field operations tracking mobile app",
        "Fast Android & iOS mobile MVP to validate with early adopters",
      ],
    },
    deliverables: {
      fr: [
        "Applications cross-platform Android & iOS (React Native / FlutterFlow / Dart)",
        "Intégration de scan QR Code, géolocalisation, caméra et notifications push",
        "Connexion temps réel à vos API SaaS et back-offices WordPress / Node.js",
        "Authentification sécurisée (JWT, stockage chiffré) et gestion hors-ligne partielle",
        "Tests multi-appareils et optimisation de fluidité (listes rapides, cache médias)",
        "Accompagnement complet à la publication sur Google Play Store & App Store",
      ],
      en: [
        "Cross-platform Android & iOS apps (React Native / FlutterFlow / Dart)",
        "QR code scanning, geolocation, camera, and push notifications",
        "Real-time sync with SaaS APIs and WordPress / Node.js backends",
        "Secure auth (JWT, encrypted storage) and offline-resilient caching",
        "Cross-device QA and smoothness tuning (fast lists, media caching)",
        "Full Google Play Store & App Store release assistance",
      ],
    },
    benefits: [
      {
        title: { fr: "Mise sur le marché rapide", en: "Fast Time-to-Market" },
        desc: {
          fr: "Une base de code unifiée pour livrer sur Android et iOS sans doubler le budget.",
          en: "A unified codebase to ship on Android and iOS without doubling your budget.",
        },
      },
      {
        title: { fr: "Connecté à votre écosystème", en: "Connected Ecosystem" },
        desc: {
          fr: "Synchronisation directe avec votre site web, vos stocks ou votre système de billetterie.",
          en: "Direct synchronization with your website, inventory, or ticketing system.",
        },
      },
      {
        title: { fr: "Expérience terrain éprouvée", en: "Field-Tested UX" },
        desc: {
          fr: "Interfaces ergonomiques conçues pour fonctionner efficacement même sur réseau mobile variable.",
          en: "Ergonomic interfaces engineered to perform reliably even on variable cellular networks.",
        },
      },
      {
        title: { fr: "Code exportable & évolutif", en: "Exportable & Scalable Code" },
        desc: {
          fr: "Architecture propre en TypeScript ou Dart prête pour vos futures évolutions fonctionnelles.",
          en: "Clean TypeScript or Dart architecture ready for future feature expansion.",
        },
      },
    ],
    faqs: [
      {
        q: {
          fr: "Quelle différence entre React Native et FlutterFlow pour mon budget ?",
          en: "What is the difference between React Native and FlutterFlow for my budget?",
        },
        a: {
          fr: "FlutterFlow permet souvent de réduire de 30 à 40 % le délai initial sur des apps de gestion ou MVP, tandis que React Native est idéal si vous avez déjà une équipe ou un SaaS React/TypeScript.",
          en: "FlutterFlow often cuts initial MVP timeline by 30–40%, while React Native is ideal if you already run a React/TypeScript SaaS.",
        },
      },
      {
        q: {
          fr: "Pouvez-vous connecter l'app à mon site WordPress ou WooCommerce ?",
          en: "Can you connect the mobile app to my existing WordPress or WooCommerce site?",
        },
        a: {
          fr: "Oui, votre site WordPress sert de back-office unique et l'application mobile synchronise produits, utilisateurs, billets et commandes via API REST.",
          en: "Yes, your WordPress site acts as a single backend while the mobile app syncs products, users, tickets, and orders via REST API.",
        },
      },
      {
        q: {
          fr: "Gérez-vous la mise en ligne sur Google Play et App Store ?",
          en: "Do you handle Google Play and App Store publishing?",
        },
        a: {
          fr: "Oui, je prépare les builds signés, les captures d'écran, les conformités requises et vous accompagne jusqu'à la validation finale sur les stores.",
          en: "Yes, I prepare signed builds, store assets, compliance checks, and guide the submission through approval.",
        },
      },
    ],
    tags: ["React Native", "FlutterFlow", "Dart", "Android", "iOS"],
  },
  {
    slug: "seo-performance",
    categorySlug: "seo",
    kicker: { fr: "Visibilité & Conversion", en: "Visibility & Conversion" },
    title: {
      fr: "SEO Technique & Optimisation des Performances",
      en: "Technical SEO & Performance Optimization",
    },
    shortDesc: {
      fr: "Audit SEO complet, Core Web Vitals, maillage sémantique et optimisation mobile pour propulser votre trafic organique.",
      en: "Comprehensive SEO audits, Core Web Vitals, semantic structure, and mobile speed tuning.",
    },
    heroSubtitle: {
      fr: "Un beau site ne suffit pas : il doit charger vite, plaire à Google et convertir vos visiteurs.",
      en: "A great-looking site isn't enough: it must load fast, rank on Google, and convert.",
    },
    overview: {
      fr: "Le référencement naturel et la performance web sont au cœur de chacune de mes réalisations. J'interviens aussi bien sur des sites existants lents ou mal indexés que dès la conception de nouveaux produits pour vous générer des clients sans dépendre de Google Ads.",
      en: "Technical SEO and web performance are baked into everything I build. I optimize slow or under-indexed existing sites as well as new builds from day one to bring organic clients without relying on Google Ads.",
    },
    detailedSections: [
      {
        heading: {
          fr: "Audit technique complet & correction des freins à l'indexation",
          en: "Full Technical Audit & Fixing Crawl/Indexing Blockers",
        },
        body: {
          fr: "Beaucoup de sites perdent des clients simplement parce que Google indexe mal leurs pages clés : balises canoniques erronées, erreurs 404, sitemaps incomplets, H1 dupliqués ou contenu JavaScript non rendu. J'audite l'ensemble de votre architecture technique pour lever chaque blocage.",
          en: "Many sites lose leads simply because Google misindexes key pages: wrong canonicals, 404s, incomplete sitemaps, duplicate H1s, or unrendered JS. I audit your entire technical stack to remove every blocker.",
        },
      },
      {
        heading: {
          fr: "Core Web Vitals (LCP, INP, CLS) & vitesse mobile sous 2 secondes",
          en: "Core Web Vitals (LCP, INP, CLS) & Sub-2s Mobile Speed",
        },
        body: {
          fr: "Sur mobile, chaque seconde gagnée réduit le taux de rebond et améliore directement votre positionnement. J'optimise vos médias (WebP/AVIF), polices, scripts tiers, mise en cache et requêtes serveur pour atteindre les scores verts sur PageSpeed Insights.",
          en: "On mobile, every saved second lowers bounce rate and lifts rankings. I tune media (WebP/AVIF), fonts, third-party scripts, caching, and server response times to hit green scores on PageSpeed Insights.",
        },
      },
      {
        heading: {
          fr: "Données structurées JSON-LD, maillage interne & visibilité IA (GEO)",
          en: "JSON-LD Structured Data, Internal Linking & AI Visibility (GEO)",
        },
        body: {
          fr: "J'implémente les schémas Schema.org (ProfessionalService, Service, FAQPage, Article), structure vos silos sémantiques (pages services + articles de blog ciblés) et optimise votre présence aussi bien sur Google Search que dans les moteurs de réponse IA.",
          en: "I implement Schema.org markup (ProfessionalService, Service, FAQPage, Article), build semantic content silos, and optimize your visibility across both Google Search and AI answer engines.",
        },
      },
    ],
    useCases: {
      fr: [
        "Site WordPress ou WooCommerce lent à accélérer (passage dans le vert Core Web Vitals)",
        "Site invisible sur Google nécessitant un audit technique, sémantique et Search Console",
        "Mise en place de données structurées JSON-LD et stratégie de contenu SEO sans Ads",
        "Accompagnement SEO lors d'une refonte ou d'un changement de nom de domaine",
      ],
      en: [
        "Slow WordPress or WooCommerce site needing Core Web Vitals optimization",
        "Invisible site requiring a full technical SEO, semantic, and Search Console fix",
        "JSON-LD structured data and organic SEO content architecture without Ads",
        "SEO preservation during a site redesign or domain migration",
      ],
    },
    deliverables: {
      fr: [
        "Audit technique complet (indexation, canoniques, sitemap, robots.txt, 404)",
        "Optimisation Core Web Vitals (LCP, INP, CLS) sur mobile et desktop",
        "Compression médias WebP, nettoyage JS/CSS bloquant et stratégie de cache",
        "Implémentation complète des données structurées JSON-LD (Schema.org)",
        "Restructuration sémantique H1/H2/H3 et maillage interne orienté conversion",
        "Configuration Google Search Console & plan d'actions éditoriales prioritaires",
      ],
      en: [
        "Full technical audit (indexing, canonicals, sitemaps, robots.txt, 404s)",
        "Core Web Vitals tuning (LCP, INP, CLS) on mobile and desktop",
        "WebP compression, render-blocking JS/CSS pruning, and caching strategy",
        "Complete JSON-LD structured data (Schema.org) implementation",
        "Semantic H1/H2/H3 restructuring and conversion-focused internal linking",
        "Google Search Console setup & prioritized editorial roadmap",
      ],
    },
    benefits: [
      {
        title: { fr: "Trafic qualifié durable", en: "Sustainable Traffic" },
        desc: {
          fr: "Attirez des prospects qui recherchent activement vos services sans dépendre uniquement de la pub.",
          en: "Attract high-intent prospects searching for your services organically without relying on Ads.",
        },
      },
      {
        title: { fr: "Taux de conversion accru", en: "Higher Conversion" },
        desc: {
          fr: "Chaque seconde gagnée au chargement réduit le taux de rebond sur mobile et augmente les prises de contact.",
          en: "Every second saved on load time directly reduces mobile bounce rates and lifts inquiries.",
        },
      },
      {
        title: { fr: "Double visibilité Google + IA", en: "Google + AI Visibility" },
        desc: {
          fr: "Un contenu structuré et balisé en JSON-LD est mieux compris par Google et par les assistants IA.",
          en: "Structured, JSON-LD marked content is understood by both Google and AI assistants.",
        },
      },
      {
        title: { fr: "Résultats mesurables", en: "Measurable Impact" },
        desc: {
          fr: "Suivi avant/après sur PageSpeed Insights, Lighthouse et Google Search Console.",
          en: "Clear before/after benchmarks on PageSpeed Insights, Lighthouse, and Search Console.",
        },
      },
    ],
    faqs: [
      {
        q: {
          fr: "En combien de temps voit-on les résultats d'une optimisation SEO & vitesse ?",
          en: "How soon do SEO and speed optimization results show up?",
        },
        a: {
          fr: "Les gains de vitesse (PageSpeed / Core Web Vitals) sont immédiats dès la mise en production. Les effets sur le positionnement Google apparaissent généralement entre 4 et 12 semaines.",
          en: "Speed gains (PageSpeed / Core Web Vitals) are immediate upon deployment. Google ranking improvements typically appear within 4–12 weeks.",
        },
      },
      {
        q: {
          fr: "Pouvez-vous optimiser mon site sans le refaire entièrement ?",
          en: "Can you optimize my existing site without rebuilding it from scratch?",
        },
        a: {
          fr: "Oui, dans la majorité des cas j'interviens directement sur votre WordPress, WooCommerce ou Next.js existant pour corriger les goulots techniques et SEO.",
          en: "Yes, in most cases I optimize your existing WordPress, WooCommerce, or Next.js site directly without a full rebuild.",
        },
      },
      {
        q: {
          fr: "Intervenez-vous aussi sur le contenu et les balises H1/H2 ?",
          en: "Do you also optimize copy and H1/H2 structure?",
        },
        a: {
          fr: "Oui, l'optimisation inclut la réécriture des balises title, meta descriptions, H1/H2 et le maillage interne vers vos pages les plus rentables.",
          en: "Yes, optimization includes refining title tags, meta descriptions, H1/H2 hierarchy, and internal linking to your key money pages.",
        },
      },
    ],
    tags: ["SEO", "Core Web Vitals", "Performance", "JSON-LD", "PageSpeed"],
  },
];
