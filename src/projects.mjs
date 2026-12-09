const assetUrl = (name) => `${import.meta.env?.BASE_URL || "/"}assets/${name}`;

export const categories = ["Web", "Mobile", "IA/Data", "Backend/API"];

export const projects = [
  {
    id: "edge-cloud",
    title: "Video Surveillance",
    kicker: "Edge to Cloud · Vidéo et IoT",
    featured: true,
    client: true,
    categories: ["Backend/API", "IA/Data"],
    summary:
      "Une chaîne de vidéosurveillance complète, de la caméra au portail web, construite autour de Frigate pour un client.",
    challenge:
      "Relier des caméras installées sur site à une plateforme cloud : détecter les événements en local, puis les remonter avec leurs images et leurs clips.",
    response:
      "Frigate et go2rtc pour la détection, MQTT (Mosquitto) pour les événements, un agent edge Python avec file SQLite et reprises d’envoi, une API FastAPI, PostgreSQL, MinIO pour les clips et un portail web. Le tout tourne avec Docker Compose.",
    impact:
      "Une démo reproductible de bout en bout, avec un mode sans caméra, des scripts de test et des gabarits de configuration sans secret, dont une variante pour matériel Intel (VAAPI et OpenVINO).",
    role: "Architecture et développement de la chaîne, de l’agent edge au portail",
    stack: ["Frigate", "MQTT", "Python", "FastAPI", "PostgreSQL", "MinIO", "Docker"],
    bullets: [
      "Détection locale avec Frigate",
      "Agent edge avec file d’envoi et reprises",
      "API cloud, PostgreSQL et stockage MinIO",
      "Portail web et mode démo sans caméra",
    ],
    note: "Projet réalisé pour un client. Code non public.",
    image: assetUrl("video-surveillance-notebook.webp"),
    imageSize: [1152, 864],
    imageAlt:
      "Schéma illustré de l’architecture de Video Surveillance : caméra, Frigate, MQTT et agent edge sur site, puis API, PostgreSQL, MinIO et portail web dans le cloud",
  },
  {
    id: "blindtrust",
    title: "Blindtrust",
    kicker: "SaaS métier · Projet professionnel",
    categories: ["Web", "Backend/API"],
    summary:
      "Une plateforme multi-acteurs pour piloter des programmes cofinancés : budgets, dépenses et preuves documentaires.",
    challenge:
      "Des règles métier lourdes, des validations à plusieurs niveaux et des informations dispersées entre partenaires.",
    response:
      "Des interfaces React et TypeScript, une API Django REST, une GED et un modèle de permissions pensé pour la traçabilité.",
    impact:
      "Un même espace pour suivre les dossiers, contrôler les dépenses et rendre les décisions plus lisibles.",
    role: "Développement full-stack, architecture produit et workflows",
    stack: ["React", "TypeScript", "Django REST", "PostgreSQL", "GED"],
    bullets: [
      "Budgets et dépenses",
      "Circuits de validation",
      "Documents et audit",
      "Architecture multi-tenant",
    ],
    details: [
      {
        title: "Pilotage",
        text: "Budgets, dépenses et suivi des programmes cofinancés.",
      },
      {
        title: "Validation",
        text: "Circuits de validation à plusieurs niveaux entre les acteurs.",
      },
      {
        title: "Documents",
        text: "GED et preuves documentaires rattachées aux dossiers.",
      },
      {
        title: "Accès et audit",
        text: "Architecture multi-tenant, permissions et traçabilité.",
      },
    ],
    image: assetUrl("blindtrust-notebook.webp"),
    imageAlt:
      "Schéma illustré de l'architecture et des workflows de Blindtrust",
  },
  {
    id: "cervo",
    title: "Cervo",
    kicker: "Web · Mobile · API · Sorties à Kara",
    categories: ["Web", "Mobile", "Backend/API"],
    summary:
      "Une plateforme pour découvrir et réserver des sorties à Kara, avec un site web, une application mobile et une API.",
    challenge:
      "Les informations sur les sorties sont dispersées entre statuts WhatsApp, groupes et affiches : prix, lieu et réservation ne sont pas toujours clairs.",
    response:
      "Un site Next.js, une API NestJS avec Prisma et PostgreSQL (réservations, billets, authentification par téléphone) et une application Flutter.",
    impact:
      "Un produit en construction, documenté (vision, règles métier, contrat d’API) et couvert par des tests. L’application mobile compile en APK de test.",
    role: "Conception produit, API, web et mobile",
    stack: ["Next.js", "NestJS", "Prisma", "PostgreSQL", "Flutter"],
    bullets: [
      "Catalogue d’événements",
      "Réservation et paiement par justificatif",
      "Billets avec QR code",
      "Espace d’administration",
    ],
    note: "Code non public.",
    image: assetUrl("cervo-notebook.webp"),
    imageSize: [1152, 864],
    imageAlt:
      "Schéma illustré de l’architecture de Cervo : site web Next.js, application Flutter, API NestJS, PostgreSQL avec Prisma et Firebase côté mobile",
  },
  {
    id: "devstreet",
    title: "DevStreet",
    kicker: "Projet perso · Full-stack · En équipe",
    categories: ["Web", "Backend/API"],
    summary:
      "Une base full-stack Django REST et React avec authentification JWT, rôles et permissions.",
    challenge:
      "Poser une architecture claire pour un projet développé à plusieurs : authentification, rôles, qualité du code et déploiement.",
    response:
      "Une API Django REST en couches (ViewSet, Service, Repository) avec PostgreSQL et JWT, une interface React 19 et TypeScript, et des pipelines CI/CD GitHub Actions.",
    impact:
      "Un dépôt public et collaboratif, avec 47 commits et 19 pull requests de ma part.",
    role: "Développement full-stack en équipe",
    stack: ["Django REST", "React", "TypeScript", "PostgreSQL", "GitHub Actions"],
    bullets: [
      "API en couches",
      "JWT, rôles et permissions",
      "Interface React 19",
      "CI/CD GitHub Actions",
    ],
    href: "https://github.com/wendkoagenda/devstreet",
    image: assetUrl("devstreet-notebook.webp"),
    imageSize: [1152, 864],
    imageAlt:
      "Schéma illustré de l’architecture de DevStreet : interface React, API Django REST en couches avec PostgreSQL, authentification et rôles, pipelines GitHub Actions",
  },
  {
    id: "reprochoice",
    title: "ReproChoice AI",
    kicker: "Mobile · IA responsable · Offline-first",
    categories: ["Mobile", "IA/Data"],
    summary:
      "Une PWA mobile d’aide au choix contraceptif, conçue pour le HASH Innovation Challenge et utilisable avec une connexion limitée.",
    challenge:
      "Rendre une information sensible, fiable et compréhensible accessible sur des réseaux instables.",
    response:
      "Une application Expo et React Native avec chat IA, base de connaissances locale, FAQ et bascule automatique hors ligne.",
    impact:
      "Un parcours conversationnel guidé, avec 6 méthodes détaillées et une FAQ de 12 questions qui restent consultables hors ligne.",
    role: "Conception produit, frontend mobile et intégration IA",
    stack: ["Expo", "React Native", "TypeScript", "Zustand", "OpenAI"],
    bullets: [
      "Chat IA encadré",
      "Mode hors ligne",
      "FAQ locale",
      "Fiches méthodes",
    ],
    image: assetUrl("reprochoice-notebook.webp"),
    imageAlt:
      "Schéma illustré de l'expérience en ligne et hors ligne de ReproChoice AI",
    href: "https://github.com/SHALLSHADOWS/cavhep-reprochoice",
  },
  {
    id: "startup-studio-ai",
    title: "Startup Studio AI",
    kicker: "IA · Agent d’idéation",
    categories: ["IA/Data"],
    summary:
      "Un agent d’idéation pour aider à faire émerger et structurer des idées de startups.",
    challenge:
      "Accompagner la réflexion qui mène d’une intuition à une idée de startup structurée.",
    response:
      "J’ai construit le RAG de l’agent. La partie OCR et le chat fonctionnent.",
    impact:
      "Un projet en cours, qui vit pour l’instant sur ma machine et n’est pas publié.",
    role: "Conception et construction du RAG",
    stack: ["RAG", "OCR", "Chat IA"],
    bullets: [
      "Agent d’idéation de startups",
      "RAG construit par mes soins",
      "OCR fonctionnel",
      "Chat fonctionnel",
    ],
    note: "Code non publié.",
    image: assetUrl("startup-studio-notebook.webp"),
    imageSize: [1152, 864],
    imageAlt:
      "Schéma illustré de Startup Studio AI : chat, OCR et RAG reliés à un agent d’idéation qui produit une idée de startup structurée",
  },
  {
    id: "soundcharts",
    title: "SNEP × Soundcharts",
    kicker: "Data engineering · IA appliquée",
    categories: ["IA/Data", "Backend/API"],
    summary:
      "Un pipeline qui transforme des milliers de fichiers musicaux hétérogènes en données enrichies et exploitables.",
    challenge:
      "Consolider des sources SNEP irrégulières, identifier les artistes et fiabiliser les correspondances de métadonnées.",
    response:
      "Des traitements Python/Pandas, une intégration Soundcharts, du matching et des contrôles de qualité reproductibles.",
    impact:
      "Des jeux de données propres, documentés et prêts pour l’analyse comme pour l’expérimentation prédictive.",
    role: "Data pipeline, intégration API et préparation IA",
    stack: ["Python", "Pandas", "ETL", "API", "Jupyter"],
    bullets: [
      "Consolidation massive",
      "Enrichissement API",
      "Matching musical",
      "Qualité des données",
    ],
    image: assetUrl("soundcharts-notebook.webp"),
    imageAlt:
      "Schéma illustré du pipeline de données SNEP et Soundcharts",
  },
  {
    id: "nextone",
    title: "NextOne",
    kicker: "Produit social · Basket communautaire",
    categories: ["Web", "Backend/API"],
    summary:
      "Un prototype d’application autour des sessions de basket locales : joueurs, matchs, scores et feed communautaire.",
    challenge:
      "Donner de la visibilité aux parties locales et garder les joueurs, les équipes et les scores lisibles.",
    response:
      "Une interface React et Vite reliée à une API Node.js (Express), Prisma et PostgreSQL, avec authentification JWT et rôles.",
    impact:
      "Un prototype qui relie découverte, participation et mémoire des matchs : sessions, scores et évaluations de joueurs.",
    role: "Product design, frontend et architecture full-stack",
    stack: ["React", "TypeScript", "Node.js", "Prisma", "PostgreSQL"],
    bullets: [
      "Feed communautaire",
      "Scores et équipes",
      "Sessions de jeu",
      "Cartes joueurs",
    ],
    image: assetUrl("nextone-notebook.webp"),
    imageSize: [1152, 864],
    imageAlt:
      "Schéma illustré de l’architecture de NextOne : interface React et Vite, espace admin, API Node.js Express, Prisma et PostgreSQL",
  },
];

