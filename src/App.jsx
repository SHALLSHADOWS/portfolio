import { contactEmailLink, sendContactMessage } from "./contact.mjs";
import { useTheme, ThemeSwitcher } from "./theme.jsx";
import Hero from "./Hero.jsx";
import { useEffect, useRef, useState } from "react";
import { Dialog } from "@base-ui/react/dialog";
import {
  ArrowRight,
  ArrowUpRight,
  Attachment,
  Check,
  CodeBrackets,
  Github,
  Linkedin,
  Mail,
  Menu,
  NavArrowLeft,
  NavArrowRight,
  OpenNewWindow,
  SendMail,
  Whatsapp,
  Xmark,
} from "iconoir-react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "motion/react";

const assetUrl = (name) => `${import.meta.env.BASE_URL}assets/${name}`;

const categories = ["Web", "Mobile", "IA/Data", "Backend/API"];

const projects = [
  {
    id: "edge-cloud",
    title: "Vidéosurveillance Edge to Cloud",
    kicker: "Projet client · Vidéo et IoT",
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
    diagram: {
      groups: [
        {
          title: "Sur site (edge)",
          arrows: true,
          nodes: [
            { name: "Caméra RTSP" },
            { name: "Frigate + go2rtc", detail: "Détection" },
            { name: "MQTT Mosquitto", detail: "Événements" },
            { name: "Agent edge", detail: "File SQLite, reprises" },
          ],
        },
        {
          title: "Cloud",
          arrows: true,
          nodes: [
            { name: "API FastAPI", detail: "Événements et clips" },
            { name: "PostgreSQL + MinIO", detail: "Données et vidéos" },
            { name: "Portail web", detail: "Consultation" },
          ],
        },
      ],
    },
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
    diagram: {
      groups: [
        {
          title: "Applications",
          nodes: [
            { name: "Site web", detail: "Next.js, PWA" },
            { name: "Mobile", detail: "Flutter" },
          ],
        },
        {
          title: "API",
          nodes: [
            { name: "NestJS", detail: "Auth par téléphone, réservations, billets, admin" },
          ],
        },
        {
          title: "Données",
          nodes: [
            { name: "PostgreSQL", detail: "Via Prisma" },
            { name: "Firebase", detail: "Côté mobile" },
          ],
        },
      ],
    },
  },
  {
    id: "devstreet",
    title: "devstreet",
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
    diagram: {
      groups: [
        {
          title: "Interface",
          nodes: [
            { name: "React 19 + TypeScript", detail: "Vite, Redux Toolkit, Tailwind" },
          ],
        },
        {
          title: "API",
          nodes: [
            { name: "Django REST", detail: "ViewSet, Service, Repository" },
            { name: "JWT", detail: "Rôles et permissions" },
          ],
        },
        {
          title: "Données et livraison",
          nodes: [
            { name: "PostgreSQL" },
            { name: "GitHub Actions", detail: "CI et CD" },
          ],
        },
      ],
    },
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
    title: "startup_studio_ai",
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
    diagram: {
      groups: [
        {
          title: "Briques de l’agent",
          nodes: [
            { name: "RAG", detail: "Construit par mes soins" },
            { name: "OCR", detail: "Fonctionnel" },
            { name: "Chat", detail: "Fonctionnel" },
          ],
        },
      ],
    },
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
    image: assetUrl("nextone-score.webp"),
    imageSecondary: assetUrl("nextone-court.png"),
    imageAlt: "Visuel produit de score final dans NextOne",
  },
];

const tools = [
  {
    name: "wa-bot",
    type: "Node.js · WhatsApp",
    detail: "Bot WhatsApp personnel avec tableau de bord protégé et déploiement sur Render.",
  },
  {
    name: "FLUX",
    type: "TypeScript · React · Fastify",
    detail: "Lecteur web local de catalogues de chaînes, avec import de listes, favoris et profils.",
  },
  {
    name: "Playlist Automator",
    type: "Python · APIs musicales",
    detail: "Transforme une playlist ou un mix vidéo en playlist musicale avec yt-dlp et Spotipy.",
    href: "https://github.com/SHALLSHADOWS/-youtube-spotify-playlist-automator",
  },
];

function Reveal({ children, className = "", delay = 0 }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 28 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function DiagramVisual({ project, expanded = false }) {
  return (
    <div
      className={`diagram-visual ${expanded ? "is-expanded" : ""}`}
      role="img"
      aria-label={`Schéma d’architecture de ${project.title}`}
    >
      <p className="diagram-caption">Schéma d’architecture</p>
      <div className="diagram-groups">
        {project.diagram.groups.map((group) => (
          <div className="diagram-group" key={group.title}>
            <h4>{group.title}</h4>
            <ol className={group.arrows ? "has-arrows" : ""}>
              {group.nodes.map((node) => (
                <li key={node.name}>
                  <strong>{node.name}</strong>
                  {node.detail && <span>{node.detail}</span>}
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
    </div>
  );
}

function ProjectVisual({ project, expanded = false }) {
  if (project.diagram) {
    return <DiagramVisual project={project} expanded={expanded} />;
  }

  if (project.imageSecondary) {
    return (
      <div className={`nextone-visual ${expanded ? "is-expanded" : ""}`}>
        <img src={project.image} alt={project.imageAlt} loading={expanded ? "eager" : "lazy"} decoding="async" />
        <img
          src={project.imageSecondary}
          loading={expanded ? "eager" : "lazy"}
          decoding="async"
          alt="Visuel du terrain de NextOne"
        />
      </div>
    );
  }

  return (
    <img
      className={`project-image ${expanded ? "is-expanded" : ""}`}
      src={project.image}
      srcSet={`${project.image.replace('.webp', '-800.webp')} 800w, ${project.image} 1536w`}
      sizes={expanded ? "90vw" : "(max-width: 820px) 100vw, 66vw"}
      width="1536" height="1024"
      loading={expanded ? "eager" : "lazy"}
      decoding="async"
      alt={project.imageAlt}
    />
  );
}

function ProjectDialog({ project, open, onOpenChange }) {
  if (!project) return null;

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Backdrop className="dialog-backdrop" />
        <Dialog.Viewport className="dialog-viewport">
          <Dialog.Popup className="dialog-popup">
            <div className="dialog-topline">
              <span>{project.kicker}</span>
              <Dialog.Close className="icon-button" aria-label="Fermer">
                <Xmark aria-hidden="true" />
              </Dialog.Close>
            </div>
            <Dialog.Title className="dialog-title">
              {project.title}
            </Dialog.Title>
            <Dialog.Description className="dialog-description">
              {project.summary}
            </Dialog.Description>

            <ProjectVisual project={project} expanded />

            <div className="dialog-story">
              <article>
                <span>01 / Enjeu</span>
                <p>{project.challenge}</p>
              </article>
              <article>
                <span>02 / Ma réponse</span>
                <p>{project.response}</p>
              </article>
              <article>
                <span>03 / Résultat et état</span>
                <p>{project.impact}</p>
              </article>
            </div>

            {project.details && (
              <div className="dialog-details">
                <h4>Périmètre</h4>
                <ul>
                  {project.details.map((detail) => (
                    <li key={detail.title}>
                      <strong>{detail.title}</strong>
                      <span>{detail.text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="dialog-footer">
              <p>{project.role}</p>
              {!project.href && project.note && (
                <span className="dialog-note">{project.note}</span>
              )}
              {project.href && (
                <a
                  href={project.href}
                  target="_blank"
                  rel="noreferrer"
                  className="text-link"
                >
                  Voir le dépôt <OpenNewWindow aria-hidden="true" />
                </a>
              )}
            </div>
          </Dialog.Popup>
        </Dialog.Viewport>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

export function App() {
  const theme = useTheme();
  const [category, setCategory] = useState("Tous");
  const [activeId, setActiveId] = useState(projects[0].id);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [contactState, setContactState] = useState("idle");
  const [emailFallback, setEmailFallback] = useState("mailto:aroukoumeisrael@gmail.com");
  const sendingContact = useRef(false);
  const reduceMotion = useReducedMotion();
  const visibleProjects =
    category === "Tous"
      ? projects
      : projects.filter((project) => project.categories.includes(category));
  const activeIndex = Math.max(
    0,
    visibleProjects.findIndex((project) => project.id === activeId),
  );
  const activeProject = visibleProjects[activeIndex];
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    if (!window.location.hash) return undefined;
    const timeout = window.setTimeout(() => {
      document.querySelector(window.location.hash)?.scrollIntoView({
        block: "start",
      });
    }, 250);
    return () => window.clearTimeout(timeout);
  }, []);

  const submitContact = async (event) => {
    event.preventDefault();
    if (sendingContact.current) return;
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    if (data._honey) return;
    sendingContact.current = true;
    setContactState("sending");
    setEmailFallback(contactEmailLink(data));
    try {
      await sendContactMessage(data);
      setContactState("success");
      form.reset();
    } catch {
      setContactState("error");
    } finally {
      sendingContact.current = false;
    }
  };

  const goToProject = (nextIndex) => {
    const normalized =
      (nextIndex + visibleProjects.length) % visibleProjects.length;
    setActiveId(visibleProjects[normalized].id);
  };

  const chooseCategory = (next) => {
    setCategory(next);
    const nextVisible =
      next === "Tous"
        ? projects
        : projects.filter((project) => project.categories.includes(next));
    if (!nextVisible.some((project) => project.id === activeId)) {
      setActiveId(nextVisible[0].id);
    }
  };

  return (
    <div className="site-shell">
      <motion.div className="scroll-progress" style={{ scaleX: progress }} />

      <header className="site-header">
        <a className="identity" href="#top" aria-label="Retour en haut">
          <strong>Lem Israel Aroukoume</strong>
          <span>Développeur full-stack</span>
        </a>

        <button
          className="menu-button"
          type="button"
          aria-label="Ouvrir le menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((value) => !value)}
        >
          {menuOpen ? <Xmark /> : <Menu />}
        </button>

        <nav className={menuOpen ? "site-nav is-open" : "site-nav"}>
          <a href="#projets" onClick={() => setMenuOpen(false)}>
            Projets
          </a>
          <a href="#approche" onClick={() => setMenuOpen(false)}>
            Approche
          </a>
          <a href="#parcours" onClick={() => setMenuOpen(false)}>
            Parcours
          </a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>
            Contact
          </a>
        </nav>
        <ThemeSwitcher preference={theme.preference} onChange={theme.setPreference} />
      </header>

      <main>
        <Hero mode={theme.mode} />

        <section className="projects-section" id="projets">
          <Reveal className="section-heading">
            <p className="section-label">Projets sélectionnés</p>
            <h2>Ouvrez le cahier.</h2>
            <p>
              Chaque double page raconte un problème réel, les décisions prises
              et le produit construit.
            </p>
          </Reveal>

          <div
            className="project-filters"
            role="group"
            aria-label="Filtrer les projets par catégorie"
          >
            {["Tous", ...categories].map((name) => (
              <button
                key={name}
                type="button"
                aria-pressed={category === name}
                className={category === name ? "is-active" : ""}
                onClick={() => chooseCategory(name)}
              >
                {name}
                <span>
                  {name === "Tous"
                    ? projects.length
                    : projects.filter((project) => project.categories.includes(name)).length}
                </span>
              </button>
            ))}
          </div>

          <div className="project-toolbar">
            <div className="project-tabs" role="tablist" aria-label="Choisir un projet">
              {visibleProjects.map((project, index) => (
                <button
                  key={project.id}
                  type="button"
                  role="tab"
                  aria-selected={activeIndex === index}
                  className={activeIndex === index ? "is-active" : ""}
                  onClick={() => setActiveId(project.id)}
                >
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  {project.title}
                </button>
              ))}
            </div>
            <div className="notebook-controls">
              <button
                className="icon-button"
                type="button"
                aria-label="Projet précédent"
                onClick={() => goToProject(activeIndex - 1)}
              >
                <NavArrowLeft aria-hidden="true" />
              </button>
              <span>
                {String(activeIndex + 1).padStart(2, "0")} /{" "}
                {String(visibleProjects.length).padStart(2, "0")}
              </span>
              <button
                className="icon-button"
                type="button"
                aria-label="Projet suivant"
                onClick={() => goToProject(activeIndex + 1)}
              >
                <NavArrowRight aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="notebook-stage">
            <AnimatePresence mode="wait" initial={false}>
              <motion.article
                className="notebook"
                key={activeProject.id}
                initial={
                  reduceMotion
                    ? false
                    : { opacity: 0, rotateY: -5, x: 24 }
                }
                animate={{ opacity: 1, rotateY: 0, x: 0 }}
                exit={
                  reduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, rotateY: 5, x: -20 }
                }
                transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
              >
                <Attachment className="paperclip-icon" aria-hidden="true" />
                <div className="notebook-right">
                  <ProjectVisual project={activeProject} />
                </div>

                <div className="notebook-spine" aria-hidden="true" />

                <div className="notebook-left">
                  <p className="project-kicker">{activeProject.kicker}</p>
                  {(activeProject.featured || activeProject.client) && (
                    <p className="project-badges">
                      {activeProject.featured && <span className="is-featured">À la une</span>}
                      {activeProject.client && <span>Projet client</span>}
                    </p>
                  )}
                  <h3>{activeProject.title}</h3>
                  <p className="project-summary">{activeProject.summary}</p>

                  <ul className="project-bullets">
                    {activeProject.bullets.map((bullet) => (
                      <li key={bullet}>
                        <Check aria-hidden="true" /> {bullet}
                      </li>
                    ))}
                  </ul>

                  <button
                    className="text-button"
                    type="button"
                    onClick={() => setDialogOpen(true)}
                  >
                    Lire l’étude de cas <ArrowUpRight aria-hidden="true" />
                  </button>
                  {!activeProject.href && activeProject.note && (
                    <p className="project-note">{activeProject.note}</p>
                  )}
                </div>

                <div className="notebook-stack">
                  {activeProject.stack.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </motion.article>
            </AnimatePresence>
          </div>
        </section>

        <section className="approach-section" id="approche">
          <Reveal className="section-heading">
            <p className="section-label">Ma manière de construire</p>
            <h2>Comprendre avant de coder.</h2>
          </Reveal>

          <div className="approach-grid">
            {[
              [
                "01",
                "Clarifier le métier",
                "Je transforme les règles, exceptions et responsabilités en un modèle compréhensible.",
              ],
              [
                "02",
                "Dessiner le système",
                "Je relie interface, API, données, permissions et intégrations autour du flux principal.",
              ],
              [
                "03",
                "Livrer par preuves",
                "Je préfère un parcours qui fonctionne, des états réels et une architecture maintenable.",
              ],
              [
                "04",
                "Mesurer et affiner",
                "Je réduis la friction, documente les décisions et améliore le produit à partir de l’usage.",
              ],
            ].map(([number, title, body], index) => (
              <Reveal className="approach-item" delay={index * 0.06} key={number}>
                <span>{number}</span>
                <h3>{title}</h3>
                <p>{body}</p>
              </Reveal>
            ))}
          </div>

          <Reveal className="stack-ledger">
            <p>Mon terrain de jeu</p>
            <div>
              <span>React / Next.js / TypeScript</span>
              <span>Django REST / FastAPI / Node.js</span>
              <span>PostgreSQL / ETL / APIs</span>
              <span>Docker / CI-CD / Support IT</span>
            </div>
          </Reveal>
        </section>

        <section className="lab-section" aria-labelledby="lab-title">
          <Reveal className="section-heading">
            <p className="section-label">Outils</p>
            <h2 id="lab-title">Outils et automatisations.</h2>
          </Reveal>

          <div className="lab-list">
            {tools.map((tool, index) => {
              const content = (
                <>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <h3>{tool.name}</h3>
                    <p>{tool.detail}</p>
                  </div>
                  <em>{tool.type}</em>
                  {tool.href ? (
                    <ArrowUpRight aria-hidden="true" />
                  ) : (
                    <small>Dépôt privé</small>
                  )}
                </>
              );
              return (
                <Reveal key={tool.name} delay={index * 0.05}>
                  {tool.href ? (
                    <a href={tool.href} target="_blank" rel="noreferrer">
                      {content}
                    </a>
                  ) : (
                    <div className="lab-row">{content}</div>
                  )}
                </Reveal>
              );
            })}
          </div>
        </section>

        <section className="career-section" id="parcours">
          <Reveal className="section-heading">
            <p className="section-label">Parcours</p>
            <h2>Du code au produit.</h2>
          </Reveal>

          <div className="career-ledger">
            <Reveal className="career-row">
              <time>2024 à aujourd’hui</time>
              <div>
                <h3>Développeur Full-Stack · Doonya Labs</h3>
                <p>
                  Produits métier multi-acteurs, APIs sécurisées, GED,
                  budgets, conformité documentaire et workflows de validation.
                </p>
              </div>
            </Reveal>
            <Reveal className="career-row">
              <time>En parallèle</time>
              <div>
                <h3>Data, IA appliquée et prototypes produit</h3>
                <p>
                  Pipelines musicaux, apps mobiles offline-first, produits
                  communautaires et automatisations API.
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <Reveal className="contact-intro">
            <p className="section-label">Une idée, un produit, un rôle ?</p>
            <h2>Écrivons la prochaine page.</h2>
            <p className="contact-copy">
              Je suis disponible pour des opportunités full-stack, produit,
              data ou support technique, en français, à distance ou sur site.
            </p>

          </Reveal>

          <div className="contact-layout">
            <Reveal className="contact-direct">
              <p className="section-label">Contact direct</p>
              <h3>Une conversation vaut mieux qu’un long brief.</h3>
              <p>
                Pour une opportunité, une mission ou une collaboration,
                écrivez-moi directement. Je réponds en français.
              </p>

              <a
                className="direct-contact-link whatsapp-link"
                href="https://wa.me/22655104687?text=Bonjour%20Lem%2C%20je%20vous%20contacte%20depuis%20votre%20portfolio."
                target="_blank"
                rel="noreferrer"
              >
                <Whatsapp aria-hidden="true" />
                <span>
                  WhatsApp
                  <strong>+226 55 10 46 87</strong>
                </span>
                <ArrowUpRight aria-hidden="true" />
              </a>
              <a
                className="direct-contact-link"
                href="mailto:aroukoumeisrael@gmail.com"
              >
                <Mail aria-hidden="true" />
                <span>
                  E-mail
                  <strong>aroukoumeisrael@gmail.com</strong>
                </span>
                <ArrowUpRight aria-hidden="true" />
              </a>

              <div className="contact-socials">
                <a
                  href="https://www.linkedin.com/in/isra%C3%ABl-aroukoume-891a9a417/"
                  target="_blank"
                  rel="noreferrer"
                >
                  <Linkedin aria-hidden="true" /> LinkedIn
                </a>
                <a
                  href="https://github.com/SHALLSHADOWS"
                  target="_blank"
                  rel="noreferrer"
                >
                  <Github aria-hidden="true" /> GitHub
                </a>
              </div>
            </Reveal>

            <Reveal className="contact-form-wrap" delay={0.08}>
              <form
                className="contact-form"
                onSubmit={submitContact}
                aria-busy={contactState === "sending"}
                onChange={(event) => {
                  if (contactState === "error") setEmailFallback(contactEmailLink(Object.fromEntries(new FormData(event.currentTarget))));
                  if (contactState === "success") setContactState("idle");
                }}
              >
                <input
                  type="hidden"
                  name="_subject"
                  value="Nouveau message depuis le portfolio"
                />
                <input type="hidden" name="_template" value="table" />
                <input type="hidden" name="_captcha" value="false" />

                <input
                  className="form-honey"
                  type="text"
                  name="_honey"
                  tabIndex="-1"
                  autoComplete="off"
                  aria-hidden="true"
                />

                <div className="form-heading">
                  <span>Formulaire de contact</span>
                  <SendMail aria-hidden="true" />
                </div>

                <div className="form-grid">
                  <label>
                    <span>Votre nom *</span>
                    <input
                      type="text"
                      name="name"
                      autoComplete="name"
                      placeholder="Nom et prénom"
                      disabled={contactState === "sending"}
                      required
                    />
                  </label>
                  <label>
                    <span>Votre e-mail *</span>
                    <input
                      type="email"
                      name="email"
                      autoComplete="email"
                      placeholder="vous@entreprise.com"
                      disabled={contactState === "sending"}
                      required
                    />
                  </label>
                </div>

                <label>
                  <span>Entreprise ou projet</span>
                  <input
                    type="text"
                    name="company"
                    disabled={contactState === "sending"}
                    autoComplete="organization"
                    placeholder="Nom de l’entreprise ou du projet"
                  />
                </label>

                <label>
                  <span>Votre message *</span>
                  <textarea
                    name="message"
                    disabled={contactState === "sending"}
                    rows="7"
                    placeholder="Parlez-moi du rôle, du projet ou du problème à résoudre…"
                    required
                  />
                </label>

                {contactState === "success" && <div className="contact-feedback is-success" role="status">
                  Votre message a été pris en charge. Merci, je vous répondrai rapidement.
                </div>}
                {contactState === "error" && <div className="contact-feedback is-error" role="alert">
                  <strong>L’envoi n’a pas pu être confirmé.</strong>
                  <p>Le service d’envoi est momentanément indisponible. Votre texte est conservé. Vous pouvez réessayer ou l’envoyer avec votre application e-mail.</p>
                  <a className="text-link" href={emailFallback}>Ouvrir mon application e-mail <ArrowUpRight aria-hidden="true" /></a>
                </div>}
                <div className="form-footer">
                  <p>
                    Vous pouvez aussi me contacter directement par e-mail ou WhatsApp.
                  </p>
                  <button className="primary-action" type="submit" disabled={contactState === "sending"}>
                    {contactState === "sending" ? "Envoi en cours…" : contactState === "error" ? "Réessayer l’envoi" : "Envoyer le message"} <SendMail aria-hidden="true" />
                  </button>
                </div>
              </form>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div>
          <CodeBrackets aria-hidden="true" />
          Conçu et développé par Lem Israel Aroukoume
        </div>
        <div className="footer-meta">
          <span>Ouagadougou · 2026</span>
        </div>
      </footer>

      <ProjectDialog
        project={activeProject}
        open={dialogOpen}
        onOpenChange={setDialogOpen}
      />
    </div>
  );
}
