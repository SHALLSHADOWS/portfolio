import { useEffect, useState } from "react";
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
  MapPin,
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
  useTransform,
} from "motion/react";

const assetUrl = (name) => `${import.meta.env.BASE_URL}assets/${name}`;

const projects = [
  {
    id: "blindtrust",
    number: "01",
    title: "Blindtrust",
    kicker: "SaaS métier · Projet phare",
    summary:
      "Une plateforme multi-acteurs pour piloter des programmes cofinancés, leurs budgets, leurs dépenses et leurs preuves documentaires.",
    challenge:
      "Des règles métier lourdes, des validations à plusieurs niveaux et des informations dispersées entre partenaires.",
    response:
      "Des interfaces React/TypeScript, une API Django REST, une GED et un modèle de permissions pensé pour la traçabilité.",
    impact:
      "Un même espace pour suivre les dossiers, fiabiliser les contrôles et rendre les décisions plus lisibles.",
    role: "Développement full-stack, architecture produit et workflows",
    stack: ["React", "TypeScript", "Django REST", "PostgreSQL", "GED"],
    bullets: [
      "Architecture multi-tenant",
      "Budgets et dépenses",
      "Circuits de validation",
      "Documents et audit",
    ],
    image: assetUrl("blindtrust-notebook.png"),
    imageAlt:
      "Schéma illustré de l'architecture et des workflows de Blindtrust",
  },
  {
    id: "reprochoice",
    number: "02",
    title: "ReproChoice AI",
    kicker: "Mobile · IA responsable · Offline-first",
    summary:
      "Une PWA mobile d’aide au choix contraceptif, conçue pour rester utile même avec une connexion limitée.",
    challenge:
      "Rendre une information sensible, fiable et compréhensible accessible sur des réseaux instables.",
    response:
      "Une expérience Expo/React Native avec chat IA, base de connaissances locale, FAQ et bascule automatique hors ligne.",
    impact:
      "Un parcours conversationnel qui privilégie l’autonomie, la confidentialité et la continuité d’accès.",
    role: "Conception produit, frontend mobile et intégration IA",
    stack: ["Expo", "React Native", "TypeScript", "Zustand", "OpenAI"],
    bullets: [
      "Chat IA encadré",
      "Mode hors ligne",
      "FAQ locale",
      "Navigation mobile",
    ],
    image: assetUrl("reprochoice-notebook.png"),
    imageAlt:
      "Schéma illustré de l'expérience en ligne et hors ligne de ReproChoice AI",
    href: "https://github.com/SHALLSHADOWS/cavhep-reprochoice",
  },
  {
    id: "soundcharts",
    number: "03",
    title: "SNEP × Soundcharts",
    kicker: "Data engineering · IA appliquée",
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
    image: assetUrl("soundcharts-notebook.png"),
    imageAlt:
      "Schéma illustré du pipeline de données SNEP et Soundcharts",
  },
  {
    id: "nextone",
    number: "04",
    title: "NextOne",
    kicker: "Produit social · Temps réel",
    summary:
      "Une expérience communautaire autour des matchs locaux, des joueurs, des scores et des rencontres à venir.",
    challenge:
      "Donner de la visibilité aux parties locales et garder les flux, équipes et scores compréhensibles en temps réel.",
    response:
      "Une interface React/Vite reliée à Node, Prisma, PostgreSQL et Socket.IO, structurée autour d’un feed vivant.",
    impact:
      "Un prototype produit complet qui relie découverte, participation et mémoire des matchs.",
    role: "Product design, frontend et architecture full-stack",
    stack: ["React", "Node.js", "Prisma", "PostgreSQL", "Socket.IO"],
    bullets: [
      "Feed communautaire",
      "Scores et équipes",
      "Sessions temps réel",
      "Identités joueurs",
    ],
    image: assetUrl("nextone-score.png"),
    imageSecondary: assetUrl("nextone-court.png"),
    imageAlt: "Visuel produit de score final dans NextOne",
  },
  {
    id: "playlist",
    number: "05",
    title: "Playlist Automator",
    kicker: "Automation · APIs musicales",
    summary:
      "Un outil Python qui transforme une playlist ou un mix vidéo en playlist musicale sans service payant.",
    challenge:
      "Extraire les pistes, nettoyer des titres bruyants et retrouver les bonnes correspondances dans un autre catalogue.",
    response:
      "Une chaîne yt-dlp + Spotipy avec nettoyage, recherche, création de playlist et rapport des correspondances.",
    impact:
      "Une automatisation gratuite, réutilisable et documentée pour un besoin concret du quotidien.",
    role: "Conception du pipeline, intégrations API et CLI",
    stack: ["Python", "yt-dlp", "Spotipy", "API", "CLI"],
    bullets: [
      "Playlists et mixes",
      "Nettoyage intelligent",
      "Recherche de titres",
      "Rapport de transfert",
    ],
    image: assetUrl("playlist-notebook.png"),
    imageAlt:
      "Illustration du pipeline d'automatisation de playlists",
    href:
      "https://github.com/SHALLSHADOWS/-youtube-spotify-playlist-automator",
  },
];

const labProjects = [
  {
    name: "Student Helpdesk",
    type: "Support IT full-stack",
    detail: "React + API Spring Boot pour suivre les demandes étudiantes.",
    href: "https://github.com/SHALLSHADOWS/React-StudentsHelpdesk",
  },
  {
    name: "Crypto Sentinel",
    type: "Prototype IA / Web3",
    detail: "Architecture FastAPI pour surveiller et analyser des tokens.",
    href: "https://github.com/SHALLSHADOWS/Crypto-Sentinel",
  },
  {
    name: "Instant Chat",
    type: "Temps réel",
    detail: "Expérimentation de messagerie instantanée et de présence.",
    href: "https://github.com/SHALLSHADOWS/Instant-Chap-App",
  },
  {
    name: "Pokémon Review API",
    type: "Backend Java",
    detail: "API Spring autour d’un catalogue et de critiques structurées.",
    href: "https://github.com/SHALLSHADOWS/PokemonReview-SpringProject",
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

function ProjectVisual({ project, expanded = false }) {
  if (project.imageSecondary) {
    return (
      <div className={`nextone-visual ${expanded ? "is-expanded" : ""}`}>
        <img src={project.image} alt={project.imageAlt} />
        <img
          src={project.imageSecondary}
          alt="Visuel du terrain de NextOne"
        />
      </div>
    );
  }

  return (
    <img
      className={`project-image ${expanded ? "is-expanded" : ""}`}
      src={project.image}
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
                <span>03 / Résultat</span>
                <p>{project.impact}</p>
              </article>
            </div>

            <div className="dialog-footer">
              <p>{project.role}</p>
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
  const [activeIndex, setActiveIndex] = useState(0);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const activeProject = projects[activeIndex];
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    restDelta: 0.001,
  });
  const heroY = useTransform(scrollYProgress, [0, 0.25], [0, 44]);
  const messageSent =
    new URLSearchParams(window.location.search).get("message") === "sent";

  useEffect(() => {
    if (!window.location.hash) return undefined;
    const timeout = window.setTimeout(() => {
      document.querySelector(window.location.hash)?.scrollIntoView({
        block: "start",
      });
    }, 250);
    return () => window.clearTimeout(timeout);
  }, []);

  const goToProject = (nextIndex) => {
    const normalized = (nextIndex + projects.length) % projects.length;
    setActiveIndex(normalized);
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
      </header>

      <main>
        <section className="hero" id="top">
          <div className="hero-copy">
            <motion.p
              className="location-line"
              initial={reduceMotion ? false : { opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.55 }}
            >
              <MapPin aria-hidden="true" />
              Ouagadougou / Remote
            </motion.p>

            <motion.h1
              initial={reduceMotion ? false : { opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            >
              Je transforme
              <br />
              des métiers complexes
              <br />
              en logiciels <em>simples.</em>
            </motion.h1>

            <motion.p
              className="hero-intro"
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.25 }}
            >
              Je conçois des outils SaaS, des APIs robustes, des pipelines de
              données et des expériences IA qui font gagner du temps et rendent
              les décisions plus fiables.
            </motion.p>

            <motion.div
              className="hero-actions"
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.4 }}
            >
              <a className="primary-action" href="#projets">
                Voir mes projets <ArrowRight aria-hidden="true" />
              </a>
              <a
                className="secondary-action"
                href="https://github.com/SHALLSHADOWS"
                target="_blank"
                rel="noreferrer"
              >
                <Github aria-hidden="true" /> GitHub
              </a>
            </motion.div>
          </div>

          <motion.div className="hero-art" style={{ y: reduceMotion ? 0 : heroY }}>
            <img
              src={assetUrl("hero-workspace.png")}
              alt="Illustration d'un bureau de développeur avec un cahier, un ordinateur et un schéma d'API"
            />
          </motion.div>
        </section>

        <section className="projects-section" id="projets">
          <Reveal className="section-heading">
            <p className="section-label">Projets sélectionnés</p>
            <h2>Ouvrez le cahier.</h2>
            <p>
              Chaque double page raconte un problème réel, les décisions prises
              et le produit construit.
            </p>
          </Reveal>

          <div className="project-tabs" role="tablist" aria-label="Choisir un projet">
            {projects.map((project, index) => (
              <button
                key={project.id}
                type="button"
                role="tab"
                aria-selected={activeIndex === index}
                className={activeIndex === index ? "is-active" : ""}
                onClick={() => setActiveIndex(index)}
              >
                <span>{project.number}</span>
                {project.title}
              </button>
            ))}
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
                <div className="notebook-left">
                  <p className="project-kicker">{activeProject.kicker}</p>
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
                </div>

                <div className="notebook-spine" aria-hidden="true" />

                <div className="notebook-right">
                  <div className="project-story">
                    <article>
                      <span>Enjeu</span>
                      <p>{activeProject.challenge}</p>
                    </article>
                    <article>
                      <span>Ma réponse</span>
                      <p>{activeProject.response}</p>
                    </article>
                    <article>
                      <span>Impact</span>
                      <p>{activeProject.impact}</p>
                    </article>
                  </div>

                  <ProjectVisual project={activeProject} />
                </div>

                <div className="notebook-stack">
                  {activeProject.stack.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </motion.article>
            </AnimatePresence>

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
                {String(projects.length).padStart(2, "0")}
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
            <p className="section-label">Le laboratoire</p>
            <h2 id="lab-title">D’autres systèmes explorés.</h2>
          </Reveal>

          <div className="lab-list">
            {labProjects.map((project, index) => (
              <Reveal key={project.name} delay={index * 0.05}>
                <a href={project.href} target="_blank" rel="noreferrer">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <h3>{project.name}</h3>
                    <p>{project.detail}</p>
                  </div>
                  <em>{project.type}</em>
                  <ArrowUpRight aria-hidden="true" />
                </a>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="career-section" id="parcours">
          <Reveal className="section-heading">
            <p className="section-label">Parcours</p>
            <h2>Du code au produit.</h2>
          </Reveal>

          <div className="career-ledger">
            <Reveal className="career-row">
              <time>2024 — Aujourd’hui</time>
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
            {messageSent && (
              <p className="contact-success" role="status">
                Message envoyé. Merci, je vous répondrai rapidement.
              </p>
            )}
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
                action="https://formsubmit.co/aroukoumeisrael@gmail.com"
                method="POST"
              >
                <input
                  type="hidden"
                  name="_subject"
                  value="Nouveau message depuis le portfolio"
                />
                <input type="hidden" name="_template" value="table" />
                <input type="hidden" name="_captcha" value="false" />
                <input
                  type="hidden"
                  name="_next"
                  value="https://shallshadows.github.io/portfolio/?message=sent#contact"
                />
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
                      required
                    />
                  </label>
                </div>

                <label>
                  <span>Entreprise ou projet</span>
                  <input
                    type="text"
                    name="company"
                    autoComplete="organization"
                    placeholder="Nom de l’entreprise ou du projet"
                  />
                </label>

                <label>
                  <span>Votre message *</span>
                  <textarea
                    name="message"
                    rows="7"
                    placeholder="Parlez-moi du rôle, du projet ou du problème à résoudre…"
                    required
                  />
                </label>

                <div className="form-footer">
                  <p>
                    Votre message sera envoyé directement à mon adresse e-mail.
                  </p>
                  <button className="primary-action" type="submit">
                    Envoyer le message <SendMail aria-hidden="true" />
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
          <a href={assetUrl("tiktok-privacy.html")}>Confidentialité</a>
          <a href={assetUrl("tiktok-terms.html")}>Conditions</a>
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
