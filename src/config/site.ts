export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  domain: string;
  year: string;
  client: string;
  description: string;
  fullDescription: string;
  challenge: string;
  features: string[];
  tags: string[];
  link: string;
  linkText: string;
  featured: boolean;
  accentColor: "terracotta" | "zellige";
  imageBg: string;
  badge: string;
  stats: { label: string; value: string }[];
}

export interface Service {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  techs: string[];
  icon: "Globe" | "Smartphone" | "ShieldCheck";
}

export interface ProcessStep {
  step: string;
  title: string;
  duration: string;
  description: string;
}

export const siteConfig = {
  developer: {
    name: "Ait Allal Mohammed",
    shortName: "Ait Allal M.",
    title: "Développeur Web & Mobile Full-Stack",
    tagline: "Conception de sites web haute performance & applications mobiles sur-mesure",
    location: "Casablanca & partout au Maroc",
    whatsappNumber: "212654942493",
    whatsappDisplay: "+212 6 54 94 24 93",
    email: "aitallalmohamed293@gmail.com",
    availableForHire: true,
  },

  whatsappMessage: encodeURIComponent(
    "Bonjour Mohammed, j'ai consulté votre portfolio et je souhaite discuter d'un projet web ou mobile pour mon entreprise."
  ),

  targetSectors: [
    { name: "BTP & Immobilier", icon: "Building2" },
    { name: "Tourisme & Agences", icon: "Compass" },
    { name: "Hôtels & Riads", icon: "Hotel" },
    { name: "Restaurants & Cafés", icon: "Utensils" },
    { name: "Cliniques & Santé", icon: "Stethoscope" },
    { name: "Commerces & Retail", icon: "ShoppingBag" },
  ],

  heroMetrics: [
    { value: "100%", label: "Sur-mesure & Responsive" },
    { value: "< 1s", label: "Temps de chargement cible" },
    { value: "24h", label: "Réponse & cadrage rapide" },
  ],

  marqueeKeywords: [
    "Sites Web Sur-Mesure",
    "Applications Mobiles Flutter",
    "Architecture Next.js & TypeScript",
    "Back-end Firebase Cloud",
    "SEO Local & Google Maps",
    "Réservation & Devis en Ligne",
    "Design UI/UX Haut de Gamme",
    "Haute Performance & Core Web Vitals",
    "Intégration WhatsApp Business",
    "Android & iOS (Code Unique)",
  ],

  services: [
    {
      number: "01",
      title: "Sites Web Vitrines & Business",
      subtitle: "Haute vitesse & conversion",
      description:
        "Conception de plateformes web modernes, crédibles et ultra-rapides pensées pour valoriser votre image de marque, rassurer vos clients et transformer vos visiteurs en demandes de devis ou réservations.",
      highlights: [
        "Direction artistique sur-mesure (zéro template générique)",
        "SEO technique & référencement local Google",
        "Parcours de conversion optimisé (Devis & WhatsApp)",
        "Performance mobile & chargement quasi instantané",
      ],
      techs: ["Next.js", "TypeScript", "Tailwind CSS", "SEO"],
      icon: "Globe",
    },
    {
      number: "02",
      title: "Applications Mobiles Sur-Mesure",
      subtitle: "Android & iOS • Flutter & Firebase",
      description:
        "Développement d'applications mobiles fluides et évolutives sur une base de code unique pour Android et iOS, connectées à un back-end cloud temps réel fiable et sécurisé.",
      highlights: [
        "Réservation, prise de rendez-vous & suivi client",
        "Catalogue interactif & espace administration",
        "Notifications Push ciblées & fidélisation",
        "Synchronisation temps réel Firebase & API",
      ],
      techs: ["Flutter", "Dart", "Firebase", "Android & iOS"],
      icon: "Smartphone",
    },
    {
      number: "03",
      title: "Accompagnement, Hébergement & Évolution",
      subtitle: "Fiabilité sur le long terme",
      description:
        "Déploiement professionnel sur votre nom de domaine, configuration SSL, suivi des performances et maintenance évolutive pour faire grandir votre outil digital sereinement.",
      highlights: [
        "Mise en ligne clé en main & nom de domaine",
        "Sécurité SSL, sauvegardes & haute disponibilité",
        "Suivi analytique & optimisations continues",
        "Support direct et réactif via WhatsApp",
      ],
      techs: ["Vercel", "DNS & SSL", "Analytics", "Maintenance"],
      icon: "ShieldCheck",
    },
  ] as Service[],

  processSteps: [
    {
      step: "01",
      title: "Échange & Cadrage",
      duration: "Jour 1 – 2",
      description:
        "Analyse de votre activité, de vos objectifs commerciaux et de vos clients cibles afin de définir une architecture claire et un devis transparent.",
    },
    {
      step: "02",
      title: "Direction UI & Maquette",
      duration: "Jour 3 – 5",
      description:
        "Création d'une identité visuelle soignée, moderne et adaptée à votre secteur, pensée en priorité pour une lecture irréprochable sur mobile.",
    },
    {
      step: "03",
      title: "Développement & Tests",
      duration: "Semaine 2",
      description:
        "Développement propre en Next.js ou Flutter, intégration des formulaires/WhatsApp, optimisation SEO et tests complets sur tous les écrans.",
    },
    {
      step: "04",
      title: "Mise en ligne & Suivi",
      duration: "Lancement",
      description:
        "Déploiement sur votre nom de domaine professionnel, indexation Google, prise en main rapide et accompagnement après la livraison.",
    },
  ] as ProcessStep[],

  projects: [
    {
      id: "tankech",
      title: "TANKECH",
      subtitle: "Construction, Rénovation & Services Multi-Techniques",
      category: "BTP & Travaux • Site Corporate",
      domain: "www.tankech.tech",
      year: "2026",
      client: "TANKECH — Tanger & Nord du Maroc",
      description:
        "Site corporate haute performance pour une entreprise de construction, rénovation et services multi-techniques (gros œuvre, plomberie, électricité, aménagements). Pensé pour inspirer confiance et convertir les demandes de devis rapidement.",
      fullDescription:
        "Conception complète de la présence digitale de TANKECH afin de positionner l'entreprise comme un acteur fiable du BTP et de la maintenance technique. L'interface met en valeur l'étendue des métiers (résidentiel, commercial et industriel) avec un parcours fluide vers la demande de devis express et le contact direct.",
      challenge:
        "Structurer une offre multi-métiers complète (gros œuvre, finitions, dépannage 24/7, aménagements spécialisés) tout en gardant une navigation claire et une conversion immédiate sur mobile.",
      features: [
        "Présentation structurée des pôles BTP & multi-techniques",
        "Parcours de demande de devis express & WhatsApp direct",
        "Architecture Next.js ultra-rapide optimisée mobile-first",
        "SEO local ciblé Tanger & Nord du Maroc + domaine .tech",
      ],
      tags: ["Next.js", "TypeScript", "Tailwind CSS", "SEO Local"],
      link: "https://www.tankech.tech",
      linkText: "Visiter www.tankech.tech",
      featured: true,
      accentColor: "terracotta",
      imageBg: "from-amber-950/90 via-stone-900 to-stone-950",
      badge: "En Production",
      stats: [
        { label: "Domaine Live", value: "tankech.tech" },
        { label: "Performance", value: "< 0.8s" },
      ],
    },
    {
      id: "zakitours",
      title: "Zaki Tours",
      subtitle: "Excursions, Circuits Privés & Voyages au Maroc",
      category: "Tourisme & Voyage • Plateforme Web",
      domain: "www.zakitours.com",
      year: "2026",
      client: "Zaki Tours — Maroc",
      description:
        "Plateforme vitrine et réservation d'excursions pour une agence de voyages et circuits privés au Maroc. Mise en scène immersive des itinéraires (désert, villes impériales, excursions sur-mesure) conçue pour séduire une clientèle internationale.",
      fullDescription:
        "Développement d'un site web élégant et rapide pour Zaki Tours, mettant en avant les circuits désertiques, visites culturelles et voyages privés à travers le Maroc. L'expérience utilisateur facilite la découverte des itinéraires et accélère la prise de contact et la demande de réservation sur-mesure.",
      challenge:
        "Offrir une expérience visuelle inspirante digne des standards internationaux du tourisme tout en conservant une vitesse d'affichage irréprochable et un tunnel de réservation sans friction.",
      features: [
        "Catalogue immersif de circuits privés & excursions au Maroc",
        "Demande d'itinéraire sur-mesure & contact direct rapide",
        "Design éditorial responsive adapté aux voyageurs mobiles",
        "Optimisation SEO tourisme & déploiement sur zakitours.com",
      ],
      tags: ["Next.js", "Tailwind CSS", "UI/UX Tourisme", "SEO"],
      link: "https://www.zakitours.com",
      linkText: "Visiter www.zakitours.com",
      featured: true,
      accentColor: "zellige",
      imageBg: "from-emerald-950/90 via-stone-900 to-stone-950",
      badge: "En Production",
      stats: [
        { label: "Domaine Live", value: "zakitours.com" },
        { label: "Expérience", value: "Mobile-First" },
      ],
    },
  ] as Project[],
};
