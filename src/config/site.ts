export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  fullDescription?: string;
  tags: string[];
  link?: string;
  linkText?: string;
  featured: boolean;
  imageBg: string;
  badge?: string;
  stats?: { label: string; value: string }[];
}

export interface Service {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  techs: string[];
  icon: string;
}

export const siteConfig = {
  // Informations personnelles et de contact (à modifier facilement)
  developer: {
    name: "Ait Allal Mohammed", // À personnaliser
    title: "Développeur Web & Mobile Senior",
    tagline: "Solutions digitales sur-mesure pour entreprises marocaines",
    location: "Casablanca & Rest du Maroc (À distance ou sur place)",
    whatsappNumber: "212654942493", // Format international sans '+' (ex: 212612345678)
    email: "aitallalmohamed293@gmail.com",
    availableForHire: true,
  },

  // WhatsApp helper message
  whatsappMessage: encodeURIComponent(
    "Bonjour, j'ai vu votre portfolio. Je souhaite discuter d'un projet web/mobile pour mon Business."
  ),

  // Prestations ciblées pour le marché marocain (BTP, Restos, Cliniques, Hôtels, Commerces)
  targetSectors: [
    { name: "BTP & Services", icon: "Building2" },
    { name: "Restaurants & Cafés", icon: "Utensils" },
    { name: "Cliniques & Santé", icon: "Stethoscope" },
    { name: "Hôtels & Riad", icon: "Hotel" },
    { name: "Commerces & Retail", icon: "ShoppingBag" },
  ],

  // Mots clés du bandeau défilant (Marquee)
  marqueeKeywords: [
    "Sites Vitrines Modernes",
    "Applications Mobiles Flutter",
    "Back-end Firebase",
    "Next.js 14 & React",
    "SEO Local Google Maps",
    "Réservation en Ligne",
    "Système d'Avis Clients",
    "Notifications Push",
    "Basse Latence & Haute Vitesse",
    "Android & iOS (Code Unique)",
  ],

  // Les 3 services principaux (conformes au brief)
  services: [
    {
      number: "01",
      title: "Sites Web Vitrines & sur-mesure",
      subtitle: "Haute vitesse & conversion locale",
      description:
        "Création de sites web modernes, ultra-rapides et parfaitement optimisés pour mobile. Idéal pour présenter vos services, générer des appels entrants et capter des clients via Google Maps et le SEO au Maroc.",
      highlights: [
        "Design sur-mesure (zéro template générique)",
        "Optimisé pour le référencement Google Local",
        "Boutons d'action WhatsApp & Appels directs",
        "Charge instantanée en moins de 1.5 seconde",
      ],
      techs: ["Next.js", "Tailwind CSS", "TypeScript", "Vercel"],
      icon: "Globe",
    },
    {
      number: "02",
      title: "Applications Mobiles (Flutter & Firebase)",
      subtitle: "Android & iOS sur une seule base de code",
      description:
        "Développement d'applications mobiles complètes et performantes pour Android & iOS. Intégration de fonctionnalités métiers indispensables pour booster votre activité.",
      highlights: [
        "Réservation & prise de rendez-vous en ligne",
        "Catalogue produits & gestion des clients",
        "Système de fidélité & Avis clients",
        "Notifications Push instantanées",
        "Intelligence Artificielle (Gemini AI) optionnelle",
      ],
      techs: ["Flutter", "Firebase", "Dart", "Android", "iOS", "Gemini AI"],
      icon: "Smartphone",
    },
    {
      number: "03",
      title: "Maintenance, Hébergement & Évolution",
      subtitle: "Tranquillité d'esprit garantie",
      description:
        "Accompagnement continu après livraison. Sécurisation, sauvegardes automatiques, mises à jour régulières et ajouts de fonctionnalités selon l'évolution de vos besoins.",
      highlights: [
        "Support technique réactif via WhatsApp",
        "Surveillance des performances & uptime 99.9%",
        "Modifications légères incluses chaque mois",
        "Sauvegardes de données sécurisées",
      ],
      techs: ["Vercel", "Firebase Cloud", "GitHub", "Analytics"],
      icon: "ShieldCheck",
    },
  ] as Service[],

  // Les 2 projets phares demandés
  projects: [
    {
      id: "tankech",
      title: "TANKECH — Services BTP & Travaux",
      category: "Site Vitrine BTP & Services",
      description:
        "Plateforme vitrine moderne pour une entreprise de BTP et services à domicile au Maroc. Présentation épurée des réalisations, demandes de devis express et intégration WhatsApp.",
      fullDescription:
        "Conception complète de l'identité digitale et développement d'un site ultra-rapide axé sur la conversion de prospects locaux dans le domaine du BTP et des travaux.",
      tags: ["Next.js", "Tailwind CSS", "TypeScript"],
      link: "https://tankech.vercel.app",
      linkText: "Visiter le site tankech.vercel.app",
      featured: true,
      imageBg: "from-amber-900/40 via-stone-900 to-stone-950",
      badge: "Projet Web Réel",
      stats: [
        { label: "Temps de charge", value: "< 0.8s" },
        { label: "Demandes de devis", value: "+140%" },
      ],
    },
    {
      id: "tourisme-app",
      title: "App Touristique & Guide IA",
      category: "Application Mobile Multiplateforme",
      description:
        "Application mobile complète de guide touristique avec recommandations personnalisées, carte interactive, système d'avis et assistant intelligent propulsé par Gemini AI.",
      fullDescription:
        "Développement Flutter & Firebase d'une application mobile pour les touristes et voyageurs au Maroc. Inclut la géolocalisation, les avis certifiés, et des conseils IA en temps réel.",
      tags: ["Flutter", "Firebase", "Gemini AI"],
      link: "https://touristiqueguid.vercel.app/",
      linkText: "Visiter touristiqueguid.vercel.app",
      featured: true,
      imageBg: "from-emerald-950 via-stone-900 to-stone-950",
      badge: "App Mobile (iOS & Android)",
      stats: [
        { label: "Plateformes", value: "iOS & Android" },
        { label: "Base de code", value: "100% Flutter" },
      ],
    },
  ] as Project[],
};
