export const COMPANY = {
  name: "Gestion Invest",
  tagline: "Votre Partenaire Technologique de Confiance",
  description:
    "Gestion Invest est une entreprise malgache spécialisée dans le développement de solutions numériques innovantes, accompagnant les entreprises et les particuliers dans leur transformation digitale.",
  email: "contact@gestioninvest.mg",
  phone: "+261 33 73 999 81",
  address: "Ambanidia, Antananarivo, Madagascar",
  founded: "2021",
};

export const NAV_LINKS = [
  { label: "Accueil", href: "#hero" },
  { label: "Services", href: "#services" },
  { label: "À propos", href: "#about" },
  { label: "Réalisations", href: "#realisations" },
  { label: "Contact", href: "#contact" },
];

export const SERVICES = [
  {
    id: "web",
    icon: "Globe",
    title: "Développement Web",
    description:
      "Conception et développement de sites web modernes, applications web performantes et plateformes e-commerce sur mesure adaptées à vos besoins.",
    features: [
      "Sites vitrine & institutionnels",
      "Applications web React/Next.js",
      "E-commerce & marketplace",
      "APIs REST & GraphQL",
    ],
    color: "#1B4F8A",
    contactSubject: "Développement Web",
  },
  {
    id: "mobile",
    icon: "Smartphone",
    title: "Applications Mobiles",
    description:
      "Développement d'applications mobiles natives et cross-platform pour Android et iOS, alliant performance et expérience utilisateur optimale.",
    features: [
      "Applications Android (Java/Kotlin)",
      "Applications iOS (Swift)",
      "React Native cross-platform",
      "Maintenance & mises à jour",
    ],
    color: "#C8962E",
    contactSubject: "Application Mobile",
  },
  {
    id: "fintech",
    icon: "CreditCard",
    title: "Solutions FinTech",
    description:
      "Intégration de solutions de paiement mobile malgaches (MVola, Airtel Money, Orange Money) et développement de plateformes financières sécurisées.",
    features: [
      "Intégration Mobile Money",
      "Systèmes de paiement sécurisés",
      "Tableaux de bord financiers",
      "API unifiées de paiement",
    ],
    color: "#0B1E3D",
    contactSubject: "Solution FinTech",
  },
  {
    id: "ia",
    icon: "Brain",
    title: "Intelligence Artificielle",
    description:
      "Intégration de solutions IA dans vos processus métier : traitement du langage naturel, génération automatique de documents, analyse prédictive.",
    features: [
      "Génération de documents (DocGen)",
      "Chatbots intelligents",
      "Analyse de données",
      "NLP & traitement de texte",
    ],
    color: "#1B4F8A",
    contactSubject: "Intelligence Artificielle",
  },
  {
    id: "maintenance",
    icon: "Settings",
    title: "Maintenance & Support",
    description:
      "Service de maintenance informatique, support technique et hébergement de vos solutions numériques avec des contrats adaptés à votre activité.",
    features: [
      "Maintenance préventive",
      "Support technique 24/7",
      "Hébergement & déploiement",
      "Mises à jour de sécurité",
    ],
    color: "#C8962E",
    contactSubject: "Maintenance & Support",
  },
  {
    id: "conseil",
    icon: "Lightbulb",
    title: "Conseil & Audit",
    description:
      "Accompagnement stratégique dans votre transformation digitale, audit de vos systèmes existants et recommandations pour optimiser votre infrastructure.",
    features: [
      "Audit technique",
      "Stratégie digitale",
      "Architecture système",
      "Formation & transfert de compétences",
    ],
    color: "#0B1E3D",
    contactSubject: "Conseil & Audit",
  },
  {
    id: "reseaux",
    icon: "Network",
    title: "Réseaux",
    description:
      "Conception, installation et administration de réseaux locaux et étendus pour les entreprises. Câblage structuré, Wi-Fi, VPN et supervision réseau.",
    features: [
      "Installation LAN/WAN",
      "Configuration Wi-Fi & routeurs",
      "VPN & accès distant sécurisé",
      "Supervision & monitoring réseau",
    ],
    color: "#1B4F8A",
    contactSubject: "Réseaux & Infrastructure",
  },
  {
    id: "systeme",
    icon: "Server",
    title: "Systèmes",
    description:
      "Administration de serveurs, virtualisation et gestion de systèmes d'exploitation. Mise en place d'infrastructures stables et performantes.",
    features: [
      "Administration Linux/Windows Server",
      "Virtualisation (VMware, Hyper-V)",
      "Sauvegarde & restauration",
      "Déploiement cloud & on-premise",
    ],
    color: "#0B1E3D",
    contactSubject: "Réseaux & Infrastructure",
  },
  {
    id: "securite",
    icon: "ShieldCheck",
    title: "Sécurité Informatique",
    description:
      "Protection de vos systèmes et données contre les cybermenaces. Audit de vulnérabilités, mise en place de pare-feux et politiques de sécurité.",
    features: [
      "Audit de sécurité & pentest",
      "Pare-feu & IDS/IPS",
      "Chiffrement des données",
      "Politique de sécurité SI",
    ],
    color: "#C8962E",
    contactSubject: "Sécurité Informatique",
  },
  {
    id: "revendeur",
    icon: "PackageCheck",
    title: "Revendeur de Produits",
    description:
      "Fourniture de matériel informatique, licences logicielles et équipements réseau de marques reconnues à des prix compétitifs pour les entreprises.",
    features: [
      "Matériel informatique (PC, serveurs)",
      "Équipements réseau (switches, AP)",
      "Licences logicielles",
      "Garantie & service après-vente",
    ],
    color: "#1B4F8A",
    contactSubject: "Revendeur de produits",
  },
];

export const STATS = [
  { value: "20+", label: "Projets livrés" },
  { value: "99,9%", label: "Clients satisfaits" },
  { value: "15+", label: "Années d'expérience" },
  { value: "100%", label: "Engagement qualité" },
];

export const REALISATIONS = [
  {
    id: "varotra",
    title: "varotra.mg",
    category: "E-commerce / Marketplace",
    description:
      "La première marketplace malgache : achetez et vendez partout à Madagascar. Une plateforme locale à l'image d'Amazon ou AliExpress, pensée pour les commerçants et acheteurs malgaches.",
    tech: ["E-commerce", "Marketplace", "Madagascar", "Multi-vendeurs"],
    color: "#C8962E",
    year: "2024",
    url: "https://varotra.mg",
  },
  {
    id: "efaina",
    title: "efaina.com",
    category: "FinTech / Plateforme API",
    description:
      "Plateforme unifiée de Mobile Money en Madagascar, agrégeant Airtel Money, MVola et Orange Money via une API unique. Interface moderne Next.js avec animations fluides.",
    tech: ["Next.js 14", "TypeScript", "TailwindCSS", "API REST"],
    color: "#1B4F8A",
    year: "2024",
    url: "https://efaina.com",
  },
  {
    id: "duerp",
    title: "duerp-enligne.com",
    category: "Solution RH / Conformité",
    description:
      "Plateforme en ligne pour la création et la gestion du Document Unique d'Évaluation des Risques Professionnels (DUERP), destinée aux entreprises souhaitant simplifier leurs obligations réglementaires en matière de sécurité au travail.",
    tech: ["Plateforme Web", "RH & Conformité", "SaaS"],
    color: "#0B1E3D",
    year: "2024",
    url: "https://www.duerp-enligne.com/",
  },
  {
    id: "speedtourism",
    title: "speedtourism.fr",
    category: "Tourisme / Réservation",
    description:
      "Plateforme dédiée au secteur du tourisme, permettant la découverte et la réservation rapide d'activités et de prestations touristiques.",
    tech: ["Plateforme Web", "Tourisme", "Réservation en ligne"],
    color: "#C8962E",
    year: "2024",
    url: "https://www.speedtourism.fr/",
  },
];

export const VALEURS = [
  {
    icon: "Shield",
    title: "Intégrité",
    description:
      "Transparence et honnêteté dans chaque relation avec nos clients et partenaires.",
  },
  {
    icon: "Zap",
    title: "Innovation",
    description:
      "Adoption des dernières technologies pour des solutions toujours à la pointe.",
  },
  {
    icon: "Star",
    title: "Excellence",
    description:
      "Livraison de projets de haute qualité, dans les délais et le budget convenus.",
  },
  {
    icon: "Heart",
    title: "Proximité",
    description:
      "Accompagnement personnalisé et écoute active des besoins de chaque client.",
  },
];

export const FAQ = [
  {
    question: "Quels types de projets prenez-vous en charge ?",
    answer:
      "Nous couvrons l'ensemble du spectre numérique : sites web, applications mobiles, plateformes FinTech, solutions IA, et maintenance informatique. Chaque projet est traité sur mesure.",
  },
  {
    question: "Travaillez-vous avec des clients hors de Madagascar ?",
    answer:
      "Oui, nous collaborons avec des clients à Madagascar et dans la région de l'Océan Indien. Notre infrastructure nous permet de gérer des projets à distance efficacement.",
  },
  {
    question: "Quels sont vos délais de livraison habituels ?",
    answer:
      "Les délais varient selon la complexité : un site vitrine en 1-2 semaines, une application mobile en 4-8 semaines, une plateforme complexe en 2-6 mois. Nous respectons scrupuleusement les plannings convenus.",
  },
  {
    question: "Proposez-vous un suivi après livraison ?",
    answer:
      "Absolument. Nous offrons des contrats de maintenance adaptés avec support technique, mises à jour de sécurité et évolutions fonctionnelles selon vos besoins.",
  },
  {
    question: "Comment se déroule le processus de développement ?",
    answer:
      "Analyse des besoins → Proposition technique & devis → Développement par sprints → Tests & validation → Livraison → Maintenance. Vous êtes impliqué à chaque étape.",
  },
];

export const CONTACT_SUBJECTS = [
  "Développement Web",
  "Application Mobile",
  "Solution FinTech",
  "Intelligence Artificielle",
  "Réseaux & Infrastructure",
  "Sécurité Informatique",
  "Revendeur de produits",
  "Maintenance & Support",
  "Conseil & Audit",
  "Demande de devis",
  "Partenariat",
  "Autre",
];

// Messages pré-générés par sujet pour le prefill depuis les cartes service
export const SUBJECT_MESSAGES: Record<string, string> = {
  "Développement Web":
    "Bonjour, je suis intéressé(e) par vos services de Développement Web. Je souhaite en savoir plus sur vos offres et discuter de mon projet. Pourriez-vous me contacter pour un échange ?",
  "Application Mobile":
    "Bonjour, je souhaite développer une application mobile et je suis intéressé(e) par vos services. Pourriez-vous me présenter vos solutions et me contacter pour discuter de mes besoins ?",
  "Solution FinTech":
    "Bonjour, je cherche une solution FinTech adaptée à mon activité (intégration de paiement mobile, plateforme financière…). Pourriez-vous me contacter pour en discuter ?",
  "Intelligence Artificielle":
    "Bonjour, je suis intéressé(e) par vos services en Intelligence Artificielle. Je souhaite explorer comment l'IA peut améliorer mes processus métier. Pouvez-vous me contacter ?",
  "Maintenance & Support":
    "Bonjour, je recherche un contrat de maintenance et de support technique pour mes systèmes informatiques. Pourriez-vous me présenter vos offres ?",
  "Conseil & Audit":
    "Bonjour, je souhaite bénéficier de vos services de Conseil & Audit pour évaluer et optimiser mon infrastructure numérique. Pouvez-vous me contacter ?",
  "Réseaux & Infrastructure":
    "Bonjour, j'ai besoin d'une expertise en réseaux et infrastructure (installation, configuration, supervision). Pourriez-vous me contacter pour évaluer mes besoins ?",
  "Sécurité Informatique":
    "Bonjour, je souhaite renforcer la sécurité informatique de mon entreprise. Je suis intéressé(e) par vos services d'audit et de protection. Pouvez-vous me contacter ?",
  "Revendeur de produits":
    "Bonjour, je suis intéressé(e) par l'acquisition de matériel informatique ou de licences logicielles. Pourriez-vous me faire parvenir votre catalogue et vos tarifs ?",
};