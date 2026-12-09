// The animation explains the existing project descriptions; it is not a live demo.
export const stories = {
  "edge-cloud": {
    headline: "Du terrain au cloud. Sans perdre le fil.",
    workshop: "Le poste d’observation", kind: "camera",
    steps: [
      ["Observer", "Caméras sur site", "La chaîne commence sur le terrain, avec les flux des caméras installées sur site."],
      ["Détecter", "Frigate + go2rtc", "Frigate et go2rtc assurent le traitement local. Les événements sont transmis par MQTT via Mosquitto."],
      ["Acheminer", "Agent Python + SQLite", "L’agent edge conserve une file locale et reprend les envois : la remontée vers le cloud possède son propre mécanisme de reprise."],
      ["Conserver", "FastAPI · PostgreSQL · MinIO", "L’API cloud reçoit les événements. PostgreSQL conserve les données; MinIO accueille les images et clips."],
      ["Consulter", "Portail web", "Le portail rend les événements consultables. Docker Compose et un mode sans caméra permettent une démonstration reproductible."],
    ],
    decisions: [
      ["Traiter au bon endroit", "La détection reste sur site; les événements et leurs médias remontent vers la plateforme cloud."],
      ["Pouvoir reproduire la chaîne", "Le mode sans caméra, les scripts de test et les gabarits sans secret facilitent la démonstration de bout en bout."],
    ],
    boundary: "Le résultat présenté est une démo reproductible, réalisée pour un client. Le code n’est pas public.",
  },
  blindtrust: {
    headline: "Un dossier. Plusieurs acteurs. Un parcours lisible.",
    workshop: "Le bureau des validations", kind: "approval",
    steps: [
      ["Rassembler", "Dossiers et programmes", "La plateforme réunit les informations d’un programme cofinancé et les pièces qui permettent de le suivre."],
      ["Piloter", "Budgets et dépenses", "Le suivi des budgets et des dépenses est relié au dossier, plutôt que dispersé entre les partenaires."],
      ["Valider", "Circuits à plusieurs niveaux", "Les acteurs interviennent dans des circuits de validation à plusieurs niveaux, selon leurs permissions."],
      ["Documenter", "GED et preuves", "Les documents et les preuves restent rattachés aux dossiers grâce à la gestion documentaire."],
      ["Tracer", "Accès et audit", "L’architecture multi-tenant, les permissions et la traçabilité structurent les accès et le suivi des décisions."],
    ],
    decisions: [
      ["Relier interface et règles métier", "React et TypeScript portent les interfaces; Django REST expose l’API et les workflows."],
      ["Donner une place aux preuves", "La GED et les contrôles d’accès accompagnent les parcours de validation, au lieu de devenir des outils séparés."],
    ],
    boundary: "Le périmètre présenté porte sur le pilotage des programmes, les validations entre acteurs, les documents et la traçabilité.",
  },
  cervo: {
    headline: "De l’envie de sortir au billet en main.",
    workshop: "Le comptoir des sorties", kind: "ticket",
    steps: [
      ["Découvrir", "Sorties à Kara", "Un catalogue rassemble les informations de sortie jusque-là dispersées entre groupes, statuts et affiches."],
      ["Réserver", "API NestJS", "Le site Next.js et l’application Flutter s’appuient sur une API NestJS pour les réservations et les parcours du produit."],
      ["Justifier", "Paiement par justificatif", "Le parcours prévoit le paiement par justificatif, dans le cadre des règles métier documentées."],
      ["Retrouver", "Billets et administration", "Les billets avec QR code et l’espace d’administration font partie du périmètre. L’authentification utilise le téléphone."],
    ],
    decisions: [
      ["Une base commune pour deux interfaces", "Le web Next.js et le mobile Flutter partagent l’API et les données Prisma/PostgreSQL."],
      ["Documenter pendant la construction", "La vision, les règles métier et le contrat d’API accompagnent le code et les tests."],
    ],
    boundary: "Cervo est en construction. L’application compile en APK de test; cette présentation ne décrit pas un service déjà lancé au public. Code non public.",
  },
  devstreet: {
    headline: "Construire à plusieurs, sur une base claire.",
    workshop: "L’atelier du code partagé", kind: "branch",
    steps: [
      ["Interagir", "React 19 + TypeScript", "L’interface React est développée en TypeScript, dans un projet full-stack collaboratif."],
      ["Autoriser", "JWT et rôles", "L’authentification JWT, les rôles et les permissions définissent les accès aux parcours."],
      ["Organiser", "ViewSet · Service · Repository", "L’API Django REST sépare les points d’entrée, la logique de service et l’accès aux données."],
      ["Persister", "PostgreSQL", "Les données du produit reposent sur PostgreSQL, derrière les couches de l’API."],
      ["Livrer", "GitHub Actions", "La qualité et la livraison font partie du travail d’équipe, avec des pipelines CI/CD GitHub Actions."],
    ],
    decisions: [
      ["Séparer les responsabilités", "La structure ViewSet, Service et Repository rend les différentes couches explicites."],
      ["Rendre le travail collectif visible", "Les commits, pull requests et pipelines documentent les contributions et le processus de livraison."],
    ],
    boundary: "Projet public réalisé en équipe. Les contributions indiquées dans le portfolio concernent mon travail; le projet n’est pas présenté comme une réalisation individuelle.",
  },
  reprochoice: {
    headline: "Une conversation qui reste accessible.",
    workshop: "Le compagnon connecté et hors ligne", kind: "phone",
    steps: [
      ["Entrer", "Parcours mobile", "L’expérience mobile a été conçue pour le HASH Innovation Challenge, avec une connexion parfois limitée."],
      ["Dialoguer", "Chat IA encadré", "Un parcours conversationnel guide l’accès à l’information à partir de l’interface Expo/React Native."],
      ["Consulter", "Méthodes et FAQ", "Les fiches de six méthodes et une FAQ de douze questions constituent les ressources locales décrites dans le projet."],
      ["Continuer", "Bascule hors ligne", "La base locale garde les fiches et la FAQ consultables quand le réseau manque. Le mode hors ligne ne signifie pas que le modèle IA s’exécute localement."],
    ],
    decisions: [
      ["Préparer la continuité d’accès", "Les ressources locales et la bascule hors ligne font partie de l’expérience dès sa conception."],
      ["Organiser l’expérience mobile", "Expo, React Native, TypeScript et Zustand structurent l’interface et ses états."],
    ],
    boundary: "La continuité hors ligne concerne les ressources locales indiquées. Cette étude ne prétend pas que toutes les fonctions connectées restent disponibles sans réseau.",
  },
  "startup-studio-ai": {
    headline: "Donner une structure à une intuition.",
    workshop: "La fabrique des idées", kind: "scan",
    steps: [
      ["Lire", "OCR", "La partie OCR fonctionne et constitue une des briques du projet d’idéation."],
      ["Relier", "RAG", "J’ai construit le RAG de l’agent pour accompagner la réflexion à partir du contexte documentaire."],
      ["Échanger", "Chat IA", "Le chat fonctionne et offre une interface de conversation avec l’agent."],
      ["Structurer", "Idée de startup", "L’objectif du produit est d’aider à faire émerger et structurer une idée, à partir d’une intuition initiale."],
    ],
    decisions: [
      ["Construire le contexte de l’agent", "Le travail présenté porte sur la conception et la construction du RAG."],
      ["Distinguer les briques et le produit final", "OCR et chat fonctionnent; l’ensemble reste un projet en cours, utilisé localement."],
    ],
    boundary: "Le projet est en cours et fonctionne pour l’instant sur ma machine. Il n’est pas encore publié.",
  },
  soundcharts: {
    headline: "De fichiers épars à des données qui parlent.",
    workshop: "L’usine à données", kind: "gears",
    steps: [
      ["Collecter", "Sources SNEP", "Le point de départ : des milliers de fichiers musicaux hétérogènes, avec des formats et des métadonnées irréguliers."],
      ["Nettoyer", "Python + Pandas", "Les traitements consolident les sources et préparent une base exploitable. C’est le premier moteur de la chaîne ETL."],
      ["Enrichir", "API Soundcharts", "L’intégration Soundcharts complète le contexte musical à partir de l’API."],
      ["Rapprocher", "Matching musical", "Le matching cherche à identifier les artistes et à fiabiliser les correspondances de métadonnées."],
      ["Exploiter", "Qualité et analyse", "Les contrôles reproductibles accompagnent les jeux de données : propres, documentés et préparés pour l’analyse ou l’expérimentation prédictive."],
    ],
    decisions: [
      ["Rendre le traitement reproductible", "Le pipeline associe Python/Pandas, l’intégration API et des contrôles de qualité."],
      ["Traiter le rapprochement comme une étape", "Identifier un artiste et fiabiliser ses métadonnées ne se réduit pas à fusionner des fichiers."],
    ],
    boundary: "Le résultat est une base de données préparée et documentée pour l’analyse. Le rapprochement des artistes et les contrôles de qualité restent des étapes à part entière du pipeline.",
  },
  nextone: {
    headline: "Un terrain local. Une communauté autour.",
    workshop: "Le terrain des rencontres", kind: "ball",
    steps: [
      ["Découvrir", "Sessions locales", "Le prototype donne de la visibilité aux sessions de basket et aux parties locales."],
      ["Participer", "Joueurs et équipes", "Les joueurs, les équipes et les cartes joueurs rendent la participation plus lisible."],
      ["Jouer", "Matchs et sessions", "L’application relie les sessions de jeu à une interface React/Vite et une API Node.js Express."],
      ["Retrouver", "Scores et évaluations", "Les scores et les évaluations de joueurs prolongent la mémoire des rencontres dans le produit."],
    ],
    decisions: [
      ["Relier interface et données du jeu", "React/TypeScript, Node.js Express, Prisma et PostgreSQL constituent la chaîne full-stack."],
      ["Structurer les accès", "L’authentification JWT et les rôles font partie de l’API décrite dans le prototype."],
    ],
    boundary: "NextOne est un prototype centré sur la découverte des sessions, la participation et la mémoire des matchs.",
  },
};
