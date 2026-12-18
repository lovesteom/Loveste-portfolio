import { Lang } from "@/context/LanguageContext";

export interface LocalizedText {
  fr: string;
  en: string;
}

export interface ProjectItem {
  slug: string;
  title: string;
  category: "wordpress" | "ecommerce" | "nextjs" | "mobile";
  categoryLabel: LocalizedText;
  shortDesc: LocalizedText;
  fullDesc: LocalizedText;
  image: string;
  stack: string[];
  url?: string;
  client: string;
  year: string;
  highlights: { fr: string[]; en: string[] };
  kpis?: { label: LocalizedText; value: string }[];
  featured?: boolean;
}

export interface PluginItem {
  id: string;
  name: LocalizedText;
  version: string;
  popular?: boolean;
  rating: string;
  downloads: number;
  description: LocalizedText;
  features: { fr: string[]; en: string[] };
  tags: { fr: string[]; en: string[] };
}

export interface ExperienceItem {
  role: LocalizedText;
  period: LocalizedText;
  company: string;
  description: LocalizedText;
  highlights: { fr: string[]; en: string[] };
}

export interface ServiceItem {
  slug: string;
  kicker: LocalizedText;
  title: LocalizedText;
  shortDesc: LocalizedText;
  heroSubtitle: LocalizedText;
  overview: LocalizedText;
  deliverables: { fr: string[]; en: string[] };
  benefits: { title: LocalizedText; desc: LocalizedText }[];
  tags: string[];
}

export interface BlogArticle {
  slug: string;
  title: LocalizedText;
  category: LocalizedText;
  categorySlug: string;
  date: LocalizedText;
  readTime: string;
  excerpt: LocalizedText;
  sections: {
    heading: LocalizedText;
    body: LocalizedText;
  }[];
}

export const PROFILE = {
  name: "Ouéziza SETANGNI",
  fullName: "Ouéziza Loveste Om SETANGNI",
  monogram: "OS.",
  email: "lovesteom@gmail.com",
  phone: "+229 01 67264246",
  phoneHref: "tel:+2290167264246",
  whatsappHref: "https://wa.me/2290167264246",
  location: { fr: "Cotonou, Bénin", en: "Cotonou, Benin" },
  calendlyUrl: "https://calendly.com/lovesteom/30min",
  cvPath: "/docs/Ouéziza-Loveste-Om-SETANGNI-2025.pdf",
  github: "https://github.com/lovesteom/",
  linkedin: "https://www.linkedin.com/in/ouezizalovesteom/",
  twitterHandle: "@oueziza",
  photoPrimary: "/images/ouez-om.jpg",
  photoSecondary: "/images/ouez.webp",
  freelancePlatforms: [
    {
      name: "ComeUp",
      logo: "/images/logo-comeup.webp",
      desc: {
        fr: "Plateforme de freelance française",
        en: "French freelance marketplace",
      },
      url: "https://comeup.com/en/@ouez-corp",
    },
    {
      name: "Codeur.com",
      logo: "/images/logo-codeur.jpg",
      desc: {
        fr: "Plateforme française pour développeurs",
        en: "French platform for developers",
      },
      url: "https://www.codeur.com/-ouezizal",
    },
    {
      name: "Upwork",
      logo: "/images/logo-upwork.jpg",
      desc: {
        fr: "Plateforme internationale de freelance",
        en: "International freelance platform",
      },
      url: "https://www.upwork.com/freelancers/~013f5864e9156dec42?mp_source=share",
    },
  ],
};

export const HERO_KPIS = [
  {
    value: "9+",
    label: { fr: "Ans d'expérience", en: "Years of experience" },
  },
  {
    value: "400+",
    label: { fr: "Projets réalisés", en: "Projects completed" },
  },
  {
    value: "100%",
    label: { fr: "Satisfaction client", en: "Client satisfaction" },
  },
];

export const EXPERTISE_LEVERS = [
  "Développement SaaS",
  "WordPress & WooCommerce",
  "Next.js & React.js",
  "React Native",
  "FlutterFlow",
  "TypeScript",
  "Node.js",
  "SEO Technique",
  "Core Web Vitals",
  "Plugins Sur Mesure",
];

export const METHOD_STEPS = [
  {
    num: "01",
    title: { fr: "Audit & Cadrage", en: "Audit & Scoping" },
    desc: {
      fr: "Analyse de vos objectifs business, de votre existant technique et de votre positionnement SEO pour poser des fondations solides.",
      en: "Analysis of your business goals, current technical stack, and SEO positioning to lay a solid foundation.",
    },
  },
  {
    num: "02",
    title: { fr: "Architecture & UI/UX", en: "Architecture & UI/UX" },
    desc: {
      fr: "Conception d'interfaces claires, responsives et orientées conversion, alignées sur votre identité de marque.",
      en: "Design of clear, responsive, conversion-oriented interfaces aligned with your brand identity.",
    },
  },
  {
    num: "03",
    title: { fr: "Développement Sur Mesure", en: "Custom Development" },
    desc: {
      fr: "Code propre et modulaire sous WordPress, Next.js, React Native ou FlutterFlow avec intégration fidèle des maquettes.",
      en: "Clean, modular code in WordPress, Next.js, React Native, or FlutterFlow with pixel-accurate mockup implementation.",
    },
  },
  {
    num: "04",
    title: { fr: "Optimisation SEO & Vitesse", en: "SEO & Speed Optimization" },
    desc: {
      fr: "Structure sémantique, données structurées, mise en cache et Core Web Vitals optimisés pour maximiser votre visibilité.",
      en: "Semantic structure, structured data, caching, and Core Web Vitals tuned to maximize organic visibility.",
    },
  },
  {
    num: "05",
    title: { fr: "Sécurité & Fiabilité", en: "Security & Reliability" },
    desc: {
      fr: "Durcissement applicatif, tests multi-écrans, sauvegardes et contrôle qualité rigoureux avant la mise en ligne.",
      en: "Application hardening, cross-device testing, backups, and thorough QA before launch.",
    },
  },
  {
    num: "06",
    title: { fr: "Suivi & Évolution", en: "Support & Growth" },
    desc: {
      fr: "Accompagnement post-lancement, maintenance proactive, formation à l'administration et améliorations continues.",
      en: "Post-launch support, proactive maintenance, admin training, and continuous improvements.",
    },
  },
];

export const SERVICES: ServiceItem[] = [
  {
    slug: "wordpress-woocommerce",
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
    deliverables: {
      fr: [
        "Création ou refonte complète de site vitrine et corporate",
        "Boutiques WooCommerce avec paiement en ligne & gestion de stocks",
        "Développement de plugins WordPress sur mesure (sécurité, réservation, billetterie)",
        "Nettoyage, sécurisation et migration sans perte de référencement",
      ],
      en: [
        "Complete corporate & showcase website creation or redesign",
        "WooCommerce stores with integrated payments & inventory",
        "Custom WordPress plugin development (security, booking, ticketing)",
        "Hardening, cleanup, and zero-SEO-loss migrations",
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
        title: { fr: "Vitesse maîtrisée", en: "Engineered Speed" },
        desc: {
          fr: "Code allégé, images WebP, cache serveur et optimisation des scripts pour des chargements sous la seconde.",
          en: "Lean code, WebP assets, server caching, and script optimization for sub-second loads.",
        },
      },
    ],
    tags: ["WordPress", "WooCommerce", "PHP", "Elementor", "Plugins"],
  },
  {
    slug: "nextjs-react",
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
    deliverables: {
      fr: [
        "Architecture SaaS complète (multi-utilisateurs, rôles, espaces clients)",
        "Dashboards analytiques et interfaces métier en Next.js, React & TypeScript",
        "Intégration d'API REST / GraphQL, paiements et abonnements",
        "Déploiement cloud scalable et optimisation SEO (SSR/SSG)",
      ],
      en: [
        "Full SaaS architecture (multi-user, roles, client portals)",
        "Analytics dashboards & business UIs in Next.js, React & TypeScript",
        "REST / GraphQL APIs, payments, and subscription integrations",
        "Scalable cloud deployment and native SEO (SSR/SSG)",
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
    ],
    tags: ["Next.js", "React.js", "TypeScript", "Node.js", "Tailwind CSS"],
  },
  {
    slug: "mobile-react-native-flutterflow",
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
    deliverables: {
      fr: [
        "Applications cross-platform Android & iOS (React Native / FlutterFlow)",
        "Intégration de scan QR Code, notifications push et authentification",
        "Connexion temps réel à vos API et back-offices WordPress/Node.js",
        "Accompagnement à la publication sur Google Play Store",
      ],
      en: [
        "Cross-platform Android & iOS apps (React Native / FlutterFlow)",
        "QR code scanning, push notifications, and authentication",
        "Real-time sync with your APIs and WordPress/Node.js backends",
        "Google Play Store release assistance",
      ],
    },
    benefits: [
      {
        title: { fr: "Mise sur le marché rapide", en: "Fast Time-to-Market" },
        desc: {
          fr: "Une base de code unifiée pour livrer plus vite sans sacrifier l'expérience mobile.",
          en: "A unified codebase to ship faster without compromising mobile UX.",
        },
      },
      {
        title: { fr: "Connecté à votre écosystème", en: "Connected Ecosystem" },
        desc: {
          fr: "Synchronisation directe avec votre site web, vos stocks ou votre système de billetterie.",
          en: "Direct synchronization with your website, inventory, or ticketing system.",
        },
      },
    ],
    tags: ["React Native", "FlutterFlow", "Dart", "Android", "Mobile"],
  },
  {
    slug: "seo-performance",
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
      fr: "Le référencement naturel et la performance web sont au cœur de chacune de mes réalisations. J'interviens aussi bien sur des sites existants lents ou mal indexés que dès la conception de nouveaux produits.",
      en: "Technical SEO and web performance are baked into everything I build. I optimize slow or under-indexed existing sites as well as new builds from day one.",
    },
    deliverables: {
      fr: [
        "Audit technique complet (indexation, balises, sitemap, robots.txt, données structurées)",
        "Optimisation Core Web Vitals (LCP, INP, CLS) sur mobile et desktop",
        "Compression médias, nettoyage JS/CSS et stratégie de cache",
        "Suivi Search Console & recommandations éditoriales",
      ],
      en: [
        "Full technical audit (indexing, meta tags, sitemaps, robots.txt, schema)",
        "Core Web Vitals tuning (LCP, INP, CLS) on mobile and desktop",
        "Asset compression, JS/CSS pruning, and caching strategy",
        "Search Console monitoring & editorial recommendations",
      ],
    },
    benefits: [
      {
        title: { fr: "Trafic qualifié durable", en: "Sustainable Traffic" },
        desc: {
          fr: "Attirez des prospects qui recherchent activement vos services sans dépendre uniquement de la pub.",
          en: "Attract high-intent prospects searching for your services organically.",
        },
      },
      {
        title: { fr: "Taux de conversion accru", en: "Higher Conversion" },
        desc: {
          fr: "Chaque seconde gagnée au chargement réduit le taux de rebond sur mobile.",
          en: "Every second saved on load time directly reduces mobile bounce rates.",
        },
      },
    ],
    tags: ["SEO", "Core Web Vitals", "Performance", "Search Console", "Speed"],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: "capchance",
    title: "Capchance",
    category: "wordpress",
    categoryLabel: { fr: "WordPress", en: "WordPress" },
    shortDesc: {
      fr: "Plateforme de prise de rendez-vous avec des conseillers en développement de carrière.",
      en: "A platform for scheduling appointments with career development advisors.",
    },
    fullDesc: {
      fr: "Conception et développement de la plateforme Capchance permettant aux utilisateurs de découvrir des conseillers en évolution professionnelle et de réserver leurs séances en ligne de manière fluide.",
      en: "Design and development of the Capchance platform enabling users to browse career development advisors and seamlessly book sessions online.",
    },
    image: "/images/Capchance.webp",
    stack: ["WordPress", "Elementor", "PHP"],
    url: "https://capchance.com/",
    client: "Capchance",
    year: "2024",
    featured: true,
    highlights: {
      fr: [
        "Parcours de prise de rendez-vous optimisé pour la conversion",
        "Intégration responsive sur mesure sous WordPress & Elementor",
        "Optimisation des performances et du référencement naturel",
      ],
      en: [
        "Conversion-focused appointment booking user journey",
        "Custom responsive integration with WordPress & Elementor",
        "Speed and technical SEO optimization",
      ],
    },
    kpis: [
      { label: { fr: "Disponibilité", en: "Uptime" }, value: "99.9%" },
      { label: { fr: "Responsive", en: "Responsive" }, value: "100%" },
    ],
  },
  {
    slug: "pixelvision",
    title: "Pixelvision",
    category: "ecommerce",
    categoryLabel: { fr: "E-commerce", en: "E-commerce" },
    shortDesc: {
      fr: "Proposition de refonte pour une plateforme permettant de transformer vos souvenirs en objets lumineux uniques et personnalisés.",
      en: "Redesign proposal for a platform that turns your memories into unique, personalized light-up items.",
    },
    fullDesc: {
      fr: "Refonte UI/UX et architecture e-commerce WooCommerce pour mettre en valeur des créations lumineuses personnalisées, avec un parcours de personnalisation produit clair et rassurant.",
      en: "UI/UX redesign and WooCommerce architecture showcasing personalized light-up creations, featuring a clear and reassuring product customization flow.",
    },
    image: "/images/pixelvision.webp",
    stack: ["WordPress", "WooCommerce", "Elementor", "PHP"],
    client: "Pixelvision",
    year: "2024",
    featured: true,
    highlights: {
      fr: [
        "Mise en avant visuelle des produits personnalisables",
        "Tunnel de commande WooCommerce simplifié",
        "Design moderne orienté confiance et conversion",
      ],
      en: [
        "Visual showcase for customizable products",
        "Streamlined WooCommerce checkout funnel",
        "Modern trust-driven conversion design",
      ],
    },
  },
  {
    slug: "om-pzeus",
    title: "Om pzeus",
    category: "nextjs",
    categoryLabel: { fr: "Web App / React", en: "Web App / React" },
    shortDesc: {
      fr: "Site de réservation de places pour des événements artistiques et culturels.",
      en: "Website for booking tickets for artistic and cultural events.",
    },
    fullDesc: {
      fr: "Plateforme événementielle combinant la souplesse de WordPress pour la gestion éditoriale et la réactivité de React/JavaScript pour la sélection et la réservation de billets.",
      en: "Event ticketing platform combining WordPress editorial flexibility with React/JavaScript interactivity for seat selection and booking.",
    },
    image: "/images/ompzeus.webp",
    stack: ["WordPress", "React", "JavaScript"],
    client: "Om pzeus",
    year: "2024",
    featured: true,
    highlights: {
      fr: [
        "Interface dynamique de réservation en React",
        "Gestion des événements et tarifs via WordPress",
        "Expérience mobile rapide pour les participants",
      ],
      en: [
        "Dynamic ticket booking UI built with React",
        "Event and pricing management powered by WordPress",
        "Fast mobile experience for attendees",
      ],
    },
  },
  {
    slug: "archis-du-possible",
    title: "Archis du Possible",
    category: "wordpress",
    categoryLabel: { fr: "WordPress", en: "WordPress" },
    shortDesc: {
      fr: "Site web moderne pour cabinet d'architecture avec galerie interactive.",
      en: "Modern website for an architecture firm with an interactive project gallery.",
    },
    fullDesc: {
      fr: "Vitrine architecturale épurée mettant en scène les réalisations du cabinet grâce à une galerie interactive fluide et une typographie soignée.",
      en: "Refined architectural showcase highlighting the firm's portfolio through a smooth interactive gallery and clean typography.",
    },
    image: "/images/archisdupossible.webp",
    stack: ["WordPress", "Elementor", "PHP"],
    url: "https://archisdupossible.com",
    client: "Archis du Possible",
    year: "2024",
    featured: true,
    highlights: {
      fr: [
        "Galerie de projets filtrable et immersive",
        "Optimisation poussée des visuels haute définition",
        "Mise en page éditoriale élégante",
      ],
      en: [
        "Filterable, immersive project gallery",
        "Heavy optimization of high-resolution imagery",
        "Clean editorial layout",
      ],
    },
  },
  {
    slug: "afrotouch-kosmetics",
    title: "Afrotouch-Kosmetics",
    category: "ecommerce",
    categoryLabel: { fr: "E-commerce", en: "E-commerce" },
    shortDesc: {
      fr: "E-commerce de produits cosmétiques avec paiement intégré.",
      en: "Cosmetics e-commerce store with integrated online payment.",
    },
    fullDesc: {
      fr: "Boutique en ligne complète sous WordPress & WooCommerce dédiée aux cosmétiques, intégrant fiches produits détaillées, paiements sécurisés et gestion des commandes.",
      en: "Full-featured WordPress & WooCommerce store for cosmetics, featuring detailed product pages, secure payments, and order management.",
    },
    image: "/images/afrotouch-kosmetics.webp",
    stack: ["WordPress", "WooCommerce", "PHP"],
    url: "https://afrotouch-kosmetics.fr",
    client: "Afrotouch-Kosmetics",
    year: "2023",
    featured: true,
    highlights: {
      fr: [
        "Passerelle de paiement intégrée et sécurisée",
        "Catalogue structuré par gammes et besoins",
        "Optimisation mobile-first du panier",
      ],
      en: [
        "Integrated secure payment gateway",
        "Catalog structured by product lines and needs",
        "Mobile-first cart and checkout optimization",
      ],
    },
  },
  {
    slug: "e-ticket-bjverif",
    title: "E-ticket BJVERIF",
    category: "mobile",
    categoryLabel: { fr: "Mobile", en: "Mobile" },
    shortDesc: {
      fr: "Application mobile de gestion et vérification des billets électroniques.",
      en: "Mobile application for managing and verifying electronic tickets.",
    },
    fullDesc: {
      fr: "Application mobile conçue avec FlutterFlow et Dart permettant aux équipes d'accueil de scanner, valider et suivre les billets électroniques en temps réel sur le terrain.",
      en: "Mobile app built with FlutterFlow and Dart enabling event staff to scan, validate, and monitor electronic tickets in real time.",
    },
    image: "/images/eticketbjverif.webp",
    stack: ["FlutterFlow", "Dart", "Mobile"],
    client: "BJVERIF",
    year: "2024",
    featured: true,
    highlights: {
      fr: [
        "Scan et validation instantanée des billets",
        "Prévention des doublons et fraudes à l'entrée",
        "Interface ergonomique utilisable en conditions terrain",
      ],
      en: [
        "Instant ticket scanning and validation",
        "Duplicate and fraud prevention at entry",
        "Ergonomic interface built for field conditions",
      ],
    },
  },
  {
    slug: "koven-agency",
    title: "Koven Agency",
    category: "wordpress",
    categoryLabel: { fr: "WordPress", en: "WordPress" },
    shortDesc: {
      fr: "Site web pour une agence marketing spécialisée en franchise & croissance réseau.",
      en: "Website for a marketing agency specializing in franchise & network growth.",
    },
    fullDesc: {
      fr: "Plateforme corporate présentant l'accompagnement stratégique de Koven Agency auprès des réseaux de franchises, avec prise de contact qualifiée.",
      en: "Corporate platform presenting Koven Agency's strategic services for franchise networks, with qualified lead capture.",
    },
    image: "/images/kovenagency.webp",
    stack: ["WordPress", "Elementor", "PHP"],
    client: "Koven Agency",
    year: "2024",
    highlights: {
      fr: [
        "Positionnement B2B clair et structuré",
        "Pages services orientées génération de leads",
        "Performances optimisées",
      ],
      en: [
        "Clear, structured B2B positioning",
        "Lead-generation focused service pages",
        "Optimized performance",
      ],
    },
  },
  {
    slug: "egest-school",
    title: "Egest School",
    category: "wordpress",
    categoryLabel: { fr: "WordPress / SaaS", en: "WordPress / SaaS" },
    shortDesc: {
      fr: "Site web de présentation d'un SaaS pour la gestion scolaire.",
      en: "Presentation website for a school management SaaS.",
    },
    fullDesc: {
      fr: "Site vitrine produit conçu pour présenter les fonctionnalités d'Egest School aux établissements scolaires et faciliter les demandes de démonstration.",
      en: "Product showcase website designed to present Egest School's capabilities to educational institutions and drive demo requests.",
    },
    image: "/images/egestschool.webp",
    stack: ["WordPress", "Elementor", "PHP"],
    client: "Egest School",
    year: "2023",
    highlights: {
      fr: [
        "Présentation claire des modules SaaS",
        "Parcours de demande de démo optimisé",
        "Design rassurant pour le secteur éducatif",
      ],
      en: [
        "Clear breakdown of SaaS modules",
        "Streamlined demo request funnel",
        "Trustworthy design tailored for education",
      ],
    },
  },
  {
    slug: "festival-nouvelle-jerusalem",
    title: "Festival Nouvelle Jerusalem",
    category: "wordpress",
    categoryLabel: { fr: "WordPress", en: "WordPress" },
    shortDesc: {
      fr: "Site web événementiel pour un festival culturel et spirituel.",
      en: "Event website for a cultural and spiritual festival.",
    },
    fullDesc: {
      fr: "Portail officiel du festival présentant la programmation, les informations pratiques et l'accueil des participants.",
      en: "Official festival portal presenting the schedule, practical info, and participant registration.",
    },
    image: "/images/festivalnouvellejerusalem.webp",
    stack: ["WordPress", "Elementor", "PHP"],
    client: "Festival Nouvelle Jerusalem",
    year: "2023",
    highlights: {
      fr: [
        "Programme événementiel lisible sur mobile",
        "Architecture prête pour les pics de trafic",
        "Administration simple pour les organisateurs",
      ],
      en: [
        "Mobile-friendly event schedule",
        "Architecture ready for traffic spikes",
        "Easy content updates for organizers",
      ],
    },
  },
  {
    slug: "martial-akakpo-associes",
    title: "MARTIAL AKAKPO & ASSOCIES",
    category: "wordpress",
    categoryLabel: { fr: "WordPress", en: "WordPress" },
    shortDesc: {
      fr: "Site web pour un cabinet d'avocats spécialisé en droit des affaires.",
      en: "Website for a law firm specializing in business law.",
    },
    fullDesc: {
      fr: "Site institutionnel sobre et crédible pour un cabinet d'avocats d'affaires, structuré par domaines d'expertise et équipe.",
      en: "Refined, authoritative institutional website for a business law firm, organized by practice areas and partners.",
    },
    image: "/images/scpmakakpo.webp",
    stack: ["WordPress", "Elementor", "PHP"],
    client: "SCP Martial Akakpo & Associés",
    year: "2023",
    highlights: {
      fr: [
        "Design institutionnel sobre et professionnel",
        "Structuration claire des pôles juridiques",
        "Référencement local et sectoriel soigné",
      ],
      en: [
        "Clean, authoritative institutional design",
        "Clear organization of legal practice areas",
        "Targeted local and sector SEO",
      ],
    },
  },
  {
    slug: "epa-campus",
    title: "EPA Campus",
    category: "wordpress",
    categoryLabel: { fr: "WordPress", en: "WordPress" },
    shortDesc: {
      fr: "Site de présentation d'une université de formation professionnelle.",
      en: "Presentation website for a professional training university.",
    },
    fullDesc: {
      fr: "Portail académique permettant aux étudiants et parents de consulter les filières, conditions d'admission et actualités du campus.",
      en: "Academic portal allowing students and parents to explore programs, admission requirements, and campus news.",
    },
    image: "/images/epa.webp",
    stack: ["WordPress", "Elementor", "PHP"],
    client: "EPA Campus",
    year: "2023",
    highlights: {
      fr: [
        "Catalogue des formations structuré",
        "Navigation fluide pour les candidats",
        "Site rapide et accessible",
      ],
      en: [
        "Structured academic program catalog",
        "Smooth navigation for prospective students",
        "Fast, accessible web experience",
      ],
    },
  },
  {
    slug: "lead-compta",
    title: "Lead Compta",
    category: "wordpress",
    categoryLabel: { fr: "WordPress", en: "WordPress" },
    shortDesc: {
      fr: "Plateforme de gestion comptable avec dashboard analytique.",
      en: "Accounting management platform with analytical dashboard.",
    },
    fullDesc: {
      fr: "Interface web dédiée aux professionnels de la comptabilité, mettant l'accent sur la clarté des indicateurs et la simplicité d'utilisation.",
      en: "Web platform built for accounting professionals, emphasizing clear metrics and ease of use.",
    },
    image: "/images/leadcompta.webp",
    stack: ["WordPress", "Elementor", "PHP"],
    url: "https://leadcompta.fr",
    client: "Lead Compta",
    year: "2024",
    highlights: {
      fr: [
        "Présentation orientée confiance et rigueur financière",
        "Parcours d'acquisition client optimisé",
        "Architecture WordPress maintenable",
      ],
      en: [
        "Trust-first financial services presentation",
        "Optimized client acquisition funnel",
        "Maintainable WordPress architecture",
      ],
    },
  },
  {
    slug: "home-in-benin",
    title: "Home in Benin",
    category: "ecommerce",
    categoryLabel: { fr: "Plateforme / Immobilier", en: "Platform / Real Estate" },
    shortDesc: {
      fr: "Plateforme de petites annonces immobilières avec recherche avancée.",
      en: "Real estate classifieds platform with advanced search.",
    },
    fullDesc: {
      fr: "Portail immobilier complet intégrant recherche multicritères (localisation, budget, type de bien), fiches détaillées et mise en relation directe.",
      en: "Complete real estate portal featuring multi-criteria search (location, budget, property type), detailed listings, and direct inquiry routing.",
    },
    image: "/images/homeinbenin.webp",
    stack: ["WordPress", "WooCommerce", "PHP"],
    client: "Home in Benin",
    year: "2023",
    highlights: {
      fr: [
        "Moteur de recherche immobilière multicritères",
        "Fiches biens enrichies et responsives",
        "Gestion centralisée des annonces",
      ],
      en: [
        "Multi-criteria property search engine",
        "Rich, responsive property detail pages",
        "Centralized listing management",
      ],
    },
  },
];

export const PLUGINS: PluginItem[] = [
  {
    id: "woo-ticket-verif",
    name: { fr: "WooTicket Verif", en: "WooTicket Verif" },
    version: "v2.0.1",
    popular: true,
    rating: "4.6",
    downloads: 870,
    description: {
      fr: "Extension WooCommerce qui génère des billets avec QR code pour vos événements et propose un tableau de bord de vérification en temps réel pour le personnel.",
      en: "WooCommerce add-on that generates QR-code tickets for events and provides a real-time verification dashboard for event staff.",
    },
    features: {
      fr: [
        "Génération automatique de QR codes uniques par commande WooCommerce",
        "Tableau de bord de scan et validation en temps réel",
        "Détection anti-doublon et historique des entrées",
      ],
      en: [
        "Automatic unique QR code generation per WooCommerce order",
        "Real-time scanning and verification dashboard",
        "Duplicate detection and check-in history log",
      ],
    },
    tags: {
      fr: ["WooCommerce", "QR Code", "PHP"],
      en: ["WooCommerce", "QR Code", "PHP"],
    },
  },
  {
    id: "ia-secure",
    name: { fr: "IA Secure", en: "IA Secure" },
    version: "v1.0.0",
    rating: "4.8",
    downloads: 450,
    description: {
      fr: "Plugin de sécurité WordPress utilisant l'IA pour détecter les menaces en temps réel, bloquer les attaques et fournir des recommandations personnalisées pour renforcer la sécurité de votre site.",
      en: "WordPress security plugin using AI to detect threats in real time, block attacks, and provide personalized recommendations to harden your site.",
    },
    features: {
      fr: [
        "Analyse comportementale des requêtes suspectes en temps réel",
        "Blocage automatique des tentatives d'intrusion",
        "Recommandations de durcissement adaptées à votre installation",
      ],
      en: [
        "Real-time behavioral analysis of suspicious requests",
        "Automated blocking of intrusion attempts",
        "Tailored security hardening recommendations",
      ],
    },
    tags: {
      fr: ["WordPress", "Sécurité", "IA"],
      en: ["WordPress", "Security", "AI"],
    },
  },
  {
    id: "wp-plongee",
    name: {
      fr: "WP Plongée Sous-Marine",
      en: "WP Scuba Diving Reservation",
    },
    version: "v1.0.0",
    rating: "4.6",
    downloads: 320,
    description: {
      fr: "Plugin de réservation pour les centres de plongée sous-marine. Permet aux clients de réserver des plongées, gérer les disponibilités et envoyer des rappels automatiques.",
      en: "Booking plugin for scuba diving centers. Allows customers to book dives, manage availability, and send automatic reminders.",
    },
    features: {
      fr: [
        "Calendrier de créneaux et gestion des capacités par sortie",
        "Réservation en ligne avec choix du niveau et matériel",
        "Rappels automatisés par e-mail avant chaque plongée",
      ],
      en: [
        "Slot calendar and capacity management per dive trip",
        "Online booking with certification level and gear options",
        "Automated email reminders before each dive",
      ],
    },
    tags: {
      fr: ["WordPress", "Réservation", "Plongée"],
      en: ["WordPress", "Booking", "Scuba Diving"],
    },
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: {
      fr: "Développeur Full-Stack Senior WordPress",
      en: "Senior Full-Stack WordPress Developer",
    },
    period: { fr: "2023 - Présent", en: "2023 - Present" },
    company: "KY-SOLUTIONS",
    description: {
      fr: "Développement d'applications web modernes et responsives, gestion complète de boutiques en ligne et pilotage technique de projets clients.",
      en: "Development of modern responsive web applications, end-to-end online store management, and technical project leadership.",
    },
    highlights: {
      fr: [
        "Développement d'applications web modernes et responsives",
        "Gestion totale de boutiques en ligne WooCommerce",
        "Maintenance proactive et suivi continu des projets",
      ],
      en: [
        "Modern, responsive web application development",
        "End-to-end management of WooCommerce stores",
        "Proactive maintenance and continuous project monitoring",
      ],
    },
  },
  {
    role: {
      fr: "Développeur Lead WordPress",
      en: "Lead WordPress Developer",
    },
    period: { fr: "2020 - 2022", en: "2020 - 2022" },
    company: "AFMB",
    description: {
      fr: "Encadrement d'équipe technique et pilotage de la refonte et du développement de plus de 100 sites web performants.",
      en: "Technical team leadership and delivery of over 100 high-performing website builds and redesigns.",
    },
    highlights: {
      fr: [
        "Création d'interfaces utilisateur performantes et accessibles",
        "Gestion et mentorat d'une équipe de développeurs",
        "Refonte et développement de plus de 100 sites web",
      ],
      en: [
        "Performant and accessible user interface creation",
        "Management and mentoring of a developer team",
        "Redesign and development of over 100 websites",
      ],
    },
  },
  {
    role: {
      fr: "Développeur Web Junior WordPress",
      en: "Junior WordPress Web Developer",
    },
    period: { fr: "2019 - 2021", en: "2019 - 2021" },
    company: "Wimtec",
    description: {
      fr: "Production à grande échelle de sites WordPress, conception de plateformes e-learning et maintenance applicative.",
      en: "High-volume WordPress website delivery, e-learning platform creation, and ongoing maintenance.",
    },
    highlights: {
      fr: [
        "Refonte de plus de 300 sites web",
        "Création de plateformes e-learning sur mesure",
        "Maintenance et suivi des sites WordPress",
      ],
      en: [
        "Redesign of over 300 websites",
        "Custom e-learning platform creation",
        "WordPress site maintenance and monitoring",
      ],
    },
  },
  {
    role: {
      fr: "Développeur Freelance Web & Mobile",
      en: "Freelance Web & Mobile Developer",
    },
    period: { fr: "2018 - 2020", en: "2018 - 2020" },
    company: "Auto-entrepreneur",
    description: {
      fr: "Accompagnement direct de clients sur leurs projets web et transmission de compétences en développement web.",
      en: "Direct client delivery for web projects and teaching web development courses.",
    },
    highlights: {
      fr: [
        "Réalisation de projets WordPress pour divers clients",
        "Gestion complète de la relation client",
        "Enseignement de cours en développement web",
      ],
      en: [
        "WordPress projects delivered for diverse clients",
        "End-to-end client relationship management",
        "Teaching web development courses",
      ],
    },
  },
];

export interface CertificationItem {
  title: LocalizedText;
  issuer: string;
  issuerShort: string;
  date: LocalizedText;
  description: LocalizedText;
  url: string;
  previewImage: string;
}

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: {
      fr: "Introduction to Mobile App Development",
      en: "Introduction to Mobile App Development",
    },
    issuer: "IBM",
    issuerShort: "IBM",
    date: { fr: "Septembre 2026", en: "September 2026" },
    description: {
      fr: "Certification IBM validant la conception d'applications mobiles cross-platform modernes et performantes.",
      en: "IBM certification validating modern cross-platform mobile application design and development.",
    },
    url: "https://www.coursera.org/account/accomplishments/verify/0ZBHQR6HE8WT",
    previewImage: "/images/certs/ibm-mobile.jpg",
  },
  {
    title: {
      fr: "Front-End Web Development with React",
      en: "Front-End Web Development with React",
    },
    issuer: "HKUST",
    issuerShort: "HKUST",
    date: { fr: "Mars 2021", en: "March 2021" },
    description: {
      fr: "Certification de The Hong Kong University of Science and Technology sur le développement d'interfaces React.",
      en: "Certification from The Hong Kong University of Science and Technology on React UI engineering.",
    },
    url: "https://www.coursera.org/account/accomplishments/verify/S4SLVGS9ZCRQ",
    previewImage: "/images/certs/hkust-react.jpg",
  },
  {
    title: {
      fr: "HTML, CSS, and Javascript for Web Developers",
      en: "HTML, CSS, and Javascript for Web Developers",
    },
    issuer: "Johns Hopkins University",
    issuerShort: "JHU",
    date: { fr: "Juin 2021", en: "June 2021" },
    description: {
      fr: "Certification Johns Hopkins University sur les fondamentaux avancés du web responsive et JavaScript.",
      en: "Johns Hopkins University certification covering advanced responsive web and JavaScript fundamentals.",
    },
    url: "https://www.coursera.org/account/accomplishments/verify/HMMKSDEERR3K",
    previewImage: "/images/certs/jhu-web.jpg",
  },
  {
    title: {
      fr: "Introduction to Social Media Marketing",
      en: "Introduction to Social Media Marketing",
    },
    issuer: "Meta",
    issuerShort: "Meta",
    date: { fr: "Avril 2021", en: "April 2021" },
    description: {
      fr: "Certification Meta dédiée à la stratégie d'acquisition sociale, au contenu et à la visibilité digitale.",
      en: "Meta certification focused on social media acquisition strategy, content, and digital visibility.",
    },
    url: "https://www.coursera.org/account/accomplishments/verify/7GKWJ2Y6UXWT",
    previewImage: "/images/certs/meta-smm.jpg",
  },
  {
    title: {
      fr: "Spécialisation Secure Embedded Systems",
      en: "Secure Embedded Systems Specialization",
    },
    issuer: "28DIGITAL",
    issuerShort: "28DIGITAL",
    date: { fr: "Septembre 2022", en: "September 2022" },
    description: {
      fr: "Spécialisation complète en sécurité des systèmes connectés, connectivité web et temps réel.",
      en: "Full specialization in connected systems security, web connectivity, and real-time engineering.",
    },
    url: "https://www.coursera.org/account/accomplishments/specialization/RGUWGLY7P4TJ",
    previewImage: "/images/certs/28digital-embedded.jpg",
  },
  {
    title: {
      fr: "Spécialisation Hands-on Internet of Things",
      en: "Hands-on Internet of Things Specialization",
    },
    issuer: "University of Illinois",
    issuerShort: "UIUC",
    date: { fr: "Août 2022", en: "August 2022" },
    description: {
      fr: "Spécialisation de l'University of Illinois Urbana-Champaign sur le cloud IoT, les réseaux et objets connectés.",
      en: "University of Illinois Urbana-Champaign specialization in IoT cloud, networking, and connected devices.",
    },
    url: "https://www.coursera.org/account/accomplishments/specialization/T55V47C5YCHX",
    previewImage: "/images/certs/uiuc-iot.jpg",
  },
];

export const EDUCATION = [
  {
    title: {
      fr: "Licence en Informatique Industrielle et Maintenance",
      en: "Bachelor's in Industrial Computing & Maintenance",
    },
    school: "CERCO",
    period: "2019 - 2023",
  },
  {
    title: {
      fr: "Formation militaire",
      en: "Military Training",
    },
    school: "Gbada, Porto-Novo",
    period: "2019",
  },
  {
    title: {
      fr: "Stage en développement web",
      en: "Web Development Internship",
    },
    school: "KhulaTech",
    period: "2016 - 2017",
  },
];

export const SKILLS = [
  { name: "WordPress / WooCommerce", level: 95 },
  { name: "Performance Web", level: 85 },
  { name: "SEO Technique", level: 80 },
  { name: "UI/UX Design & Intégration", level: 70 },
  { name: "Mobile (React Native / FlutterFlow)", level: 86 },
  { name: "React / Next.js", level: 87 },
  { name: "Bases de données (SQL / MySQL)", level: 60 },
  { name: "TypeScript", level: 80 },
  { name: "Node.js", level: 78 },
  { name: "DevOps & Déploiement", level: 50 },
];

export const WHY_ITEMS = [
  {
    title: { fr: "Un code orienté résultats", en: "Result-Driven Engineering" },
    desc: {
      fr: "Chaque ligne de code sert un objectif concret : vitesse de chargement, visibilité Google et taux de conversion.",
      en: "Every line of code serves a tangible goal: loading speed, Google visibility, and conversion rate.",
    },
  },
  {
    title: { fr: "Réactivité & transparence", en: "Speed & Transparency" },
    desc: {
      fr: "Un interlocuteur unique, des points d'avancement clairs et des délais tenus du cadrage à la mise en production.",
      en: "A single point of contact, clear progress updates, and reliable delivery from scoping to launch.",
    },
  },
  {
    title: { fr: "Double compétence Web & Mobile", en: "Web & Mobile Versatility" },
    desc: {
      fr: "WordPress, Next.js, React Native ou FlutterFlow : je choisis la technologie la plus adaptée à votre besoin réel.",
      en: "WordPress, Next.js, React Native, or FlutterFlow: I pick the right stack for your actual business need.",
    },
  },
  {
    title: { fr: "Culture SEO intégrée", en: "SEO Baked In" },
    desc: {
      fr: "Vos pages sont structurées dès le départ pour les moteurs de recherche et les Core Web Vitals.",
      en: "Your pages are architected from day one for search engines and Core Web Vitals.",
    },
  },
  {
    title: { fr: "Expérience éprouvée (400+ sites)", en: "Proven Track Record (400+ Sites)" },
    desc: {
      fr: "Plus de 9 ans de pratique sur des secteurs variés : e-commerce, juridique, éducation, immobilier, SaaS et événementiel.",
      en: "9+ years across diverse industries: e-commerce, legal, education, real estate, SaaS, and events.",
    },
  },
  {
    title: { fr: "Accompagnement humain", en: "Human Partnership" },
    desc: {
      fr: "Formation à la prise en main, documentation et disponibilité pour faire évoluer votre outil dans la durée.",
      en: "Hands-on training, documentation, and ongoing availability to evolve your product long-term.",
    },
  },
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: "meilleures-pratiques-seo",
    title: {
      fr: "Les meilleures pratiques SEO pour performer durablement",
      en: "SEO Best Practices for Sustainable Organic Growth",
    },
    category: { fr: "SEO", en: "SEO" },
    categorySlug: "seo",
    date: { fr: "20 Janvier 2024", en: "January 20, 2024" },
    readTime: "5 min",
    excerpt: {
      fr: "Découvrez les stratégies SEO essentielles pour améliorer votre visibilité en ligne et attirer des clients qualifiés.",
      en: "Discover the essential SEO strategies to boost your online visibility and attract qualified leads.",
    },
    sections: [
      {
        heading: {
          fr: "1. Soigner les Core Web Vitals et la vitesse mobile",
          en: "1. Nail Core Web Vitals and Mobile Speed",
        },
        body: {
          fr: "Google évalue directement l'expérience utilisateur réelle via le LCP (temps d'affichage du plus grand élément), l'INP (réactivité aux interactions) et le CLS (stabilité visuelle). Compresser vos images en WebP, différer les scripts non critiques et utiliser un cache efficace sont les premiers leviers à activer.",
          en: "Google directly measures real-world UX through LCP, INP, and CLS. Converting assets to WebP, deferring non-critical scripts, and configuring proper caching are the fastest wins.",
        },
      },
      {
        heading: {
          fr: "2. Structurer l'architecture sémantique",
          en: "2. Build a Clean Semantic Architecture",
        },
        body: {
          fr: "Une hiérarchie claire de titres (un seul H1 par page, des H2/H3 logiques), des URL courtes et descriptives ainsi qu'un maillage interne cohérent permettent aux robots d'indexation de comprendre immédiatement vos pages piliers.",
          en: "A clear heading hierarchy (one H1 per page, logical H2/H3s), clean descriptive URLs, and purposeful internal linking help crawlers understand your core pages immediately.",
        },
      },
      {
        heading: {
          fr: "3. Répondre à l'intention de recherche",
          en: "3. Match Search Intent",
        },
        body: {
          fr: "Chaque page service ou article doit apporter une réponse précise et actionnable à une question réelle de vos prospects. La qualité du contenu et les données structurées (JSON-LD) renforcent votre crédibilité.",
          en: "Every service page or article should give a concrete, actionable answer to a real prospect question. High-value content paired with JSON-LD structured data builds lasting authority.",
        },
      },
    ],
  },
  {
    slug: "developper-avec-nextjs",
    title: {
      fr: "Développer avec Next.js : avantages et bonnes pratiques",
      en: "Building with Next.js: Benefits and Best Practices",
    },
    category: { fr: "Développement", en: "Development" },
    categorySlug: "developpement",
    date: { fr: "15 Janvier 2024", en: "January 15, 2024" },
    readTime: "7 min",
    excerpt: {
      fr: "Explorez pourquoi Next.js est devenu un framework incontournable pour les développeurs React modernes.",
      en: "Explore why Next.js has become the go-to framework for modern React developers.",
    },
    sections: [
      {
        heading: {
          fr: "Rendu serveur, génération statique et SEO",
          en: "Server Rendering, Static Generation, and SEO",
        },
        body: {
          fr: "Contrairement à une SPA React classique qui livre une page vide avant l'exécution du JavaScript, Next.js génère du HTML complet côté serveur ou au build. Résultat : un affichage quasi instantané et un référencement naturel optimal.",
          en: "Unlike a classic React SPA that ships an empty shell before JavaScript executes, Next.js delivers complete HTML from the server or at build time—yielding instant paint and rock-solid SEO.",
        },
      },
      {
        heading: {
          fr: "App Router et Server Components",
          en: "App Router and Server Components",
        },
        body: {
          fr: "En séparant les Server Components des Client Components interactifs, on réduit drastiquement la quantité de JavaScript envoyée au navigateur tout en gardant une expérience utilisateur fluide.",
          en: "Separating Server Components from interactive Client Components dramatically cuts the JavaScript bundle sent to the browser while preserving rich interactivity.",
        },
      },
    ],
  },
  {
    slug: "wordpress-vs-headless-cms",
    title: {
      fr: "WordPress vs Headless CMS : quel choix pour votre projet ?",
      en: "WordPress vs Headless CMS: Which One Fits Your Project?",
    },
    category: { fr: "WordPress", en: "WordPress" },
    categorySlug: "wordpress",
    date: { fr: "10 Janvier 2024", en: "January 10, 2024" },
    readTime: "6 min",
    excerpt: {
      fr: "Analysez les avantages et inconvénients de WordPress classique et des architectures headless pour votre prochain site.",
      en: "Compare classic WordPress and headless architectures to choose the right stack for your next web project.",
    },
    sections: [
      {
        heading: {
          fr: "Quand choisir WordPress classique",
          en: "When Classic WordPress Wins",
        },
        body: {
          fr: "Pour un site vitrine, un blog éditorial ou une boutique WooCommerce avec un budget maîtrisé et un besoin d'autonomie rapide des équipes marketing, WordPress reste imbattable grâce à son écosystème mature.",
          en: "For showcase sites, editorial blogs, or WooCommerce stores with a focused budget and teams needing immediate publishing autonomy, classic WordPress remains unmatched.",
        },
      },
      {
        heading: {
          fr: "Quand passer au Headless (WordPress API + Next.js)",
          en: "When to Go Headless (WordPress API + Next.js)",
        },
        body: {
          fr: "Si vous devez diffuser le même contenu vers un site ultra-rapide, une application mobile React Native et des portails partenaires, découpler le back-office WordPress d'un front Next.js offre une flexibilité totale.",
          en: "When you need to distribute the same content across an ultra-fast web app, a React Native mobile app, and partner portals, decoupling WordPress behind Next.js provides total flexibility.",
        },
      },
    ],
  },
  {
    slug: "optimiser-performances-mobile",
    title: {
      fr: "Optimiser les performances mobile : guide complet",
      en: "Optimizing Mobile Web Performance: A Practical Guide",
    },
    category: { fr: "Performance", en: "Performance" },
    categorySlug: "performance",
    date: { fr: "5 Janvier 2024", en: "January 5, 2024" },
    readTime: "8 min",
    excerpt: {
      fr: "Apprenez comment améliorer la vitesse de votre site mobile et offrir une expérience utilisateur irréprochable.",
      en: "Learn how to speed up your mobile site and deliver a frictionless user experience.",
    },
    sections: [
      {
        heading: {
          fr: "Pourquoi la barre des 3 secondes est décisive",
          en: "Why the 3-Second Threshold Matters",
        },
        body: {
          fr: "Sur connexion 4G ou réseau mobile contraint, plus de la moitié des visiteurs quittent une page qui met plus de 3 secondes à s'afficher. Optimiser le poids des médias, les polices web et le temps de réponse serveur (TTFB) a un impact direct sur vos ventes.",
          en: "On cellular connections, over half of visitors abandon pages taking longer than 3 seconds to load. Optimizing media weight, web fonts, and server TTFB directly lifts conversions.",
        },
      },
      {
        heading: {
          fr: "Checklist rapide d'optimisation",
          en: "Quick Optimization Checklist",
        },
        body: {
          fr: "1) Servir des images dimensionnées en WebP/AVIF. 2) Limiter les polices et activer font-display: swap. 3) Supprimer les extensions et scripts tiers inutilisés. 4) Tester régulièrement avec PageSpeed Insights et Lighthouse.",
          en: "1) Serve properly sized WebP/AVIF images. 2) Limit font weights and use font-display: swap. 3) Remove unused plugins and third-party scripts. 4) Audit regularly with PageSpeed Insights and Lighthouse.",
        },
      },
    ],
  },
];

export const FAQS = [
  {
    q: {
      fr: "Quels types de projets réalisez-vous le plus souvent ?",
      en: "What types of projects do you deliver most often?",
    },
    a: {
      fr: "J'accompagne principalement les entreprises et entrepreneurs sur la création de plateformes SaaS sur mesure (Next.js/React/Node.js), les sites WordPress & WooCommerce, les plugins WordPress et les applications mobiles React Native / FlutterFlow.",
      en: "I primarily partner with businesses and founders on custom SaaS platforms (Next.js/React/Node.js), WordPress & WooCommerce sites, custom WordPress plugins, and React Native / FlutterFlow mobile apps.",
    },
  },
  {
    q: {
      fr: "Travaillez-vous uniquement au Bénin ou également à l'international ?",
      en: "Do you only work in Benin or with international clients as well?",
    },
    a: {
      fr: "Basé à Cotonou (Bénin), j'accompagne des clients partout dans le monde (France, Europe, Afrique francophone, Amérique du Nord), en direct ou via ComeUp, Codeur.com et Upwork.",
      en: "Based in Cotonou (Benin), I collaborate with clients worldwide (France, Europe, Francophone Africa, North America), directly or via ComeUp, Codeur.com, and Upwork.",
    },
  },
  {
    q: {
      fr: "Quel est le délai moyen pour créer un site vitrine ou e-commerce ?",
      en: "What is the typical timeline for a showcase or e-commerce website?",
    },
    a: {
      fr: "Un site vitrine WordPress sur mesure est généralement livré en 2 à 3 semaines. Une boutique WooCommerce complète ou une application Next.js / mobile demande entre 4 et 8 semaines selon les fonctionnalités.",
      en: "A custom WordPress showcase site typically takes 2 to 3 weeks. A full WooCommerce store or Next.js / mobile application takes 4 to 8 weeks depending on scope.",
    },
  },
  {
    q: {
      fr: "Le référencement naturel (SEO) et la performance sont-ils inclus ?",
      en: "Are technical SEO and performance optimization included?",
    },
    a: {
      fr: "Oui, systématiquement. Chaque site est livré avec une structure sémantique propre, des balises méta optimisées, des images compressées en WebP, un sitemap XML et une attention particulière aux Core Web Vitals.",
      en: "Yes, always. Every site ships with clean semantic HTML, optimized meta tags, WebP-compressed assets, an XML sitemap, and Core Web Vitals tuning.",
    },
  },
  {
    q: {
      fr: "Proposez-vous la maintenance après la mise en ligne ?",
      en: "Do you offer post-launch maintenance and support?",
    },
    a: {
      fr: "Oui, je propose des forfaits ou interventions ponctuelles pour les mises à jour WordPress/plugins, la surveillance sécurité, les sauvegardes et l'ajout de nouvelles fonctionnalités.",
      en: "Yes, I offer ongoing maintenance plans or on-demand support for WordPress/plugin updates, security monitoring, backups, and new feature iterations.",
    },
  },
  {
    q: {
      fr: "Comment démarrer une collaboration ?",
      en: "How do we get started on a project?",
    },
    a: {
      fr: "Vous pouvez réserver un appel découverte de 30 minutes via Calendly ou m'envoyer votre besoin via le formulaire de contact afin de recevoir un cadrage et un devis détaillé sous 24 à 48h.",
      en: "You can book a 30-minute discovery call via Calendly or send your brief through the contact form to receive a scope outline and quote within 24–48 hours.",
    },
  },
];

export function t(text: LocalizedText, lang: Lang): string {
  return text[lang];
}
