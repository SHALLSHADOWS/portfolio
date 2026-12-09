import { categories, projects } from "./projects.mjs";
import ProjectStudy from "./ProjectStudy.jsx";
import { projectFromHash, projectHref } from "./project-navigation.mjs";
import { contactEmailLink, sendContactMessage } from "./contact.mjs";
import { useTheme, ThemeSwitcher } from "./theme.jsx";
import Hero from "./Hero.jsx";
import { useEffect, useRef, useState } from "react";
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


const tools = [
  {
    name: "WA Bot",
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

function ProjectVisual({ project }) {
  const [width, height] = project.imageSize || [1536, 1024];

  return (
    <img
      className="project-image"
      src={project.image}
      srcSet={`${project.image.replace('.webp', '-800.webp')} 800w, ${project.image} ${width}w`}
      sizes="(max-width: 820px) 100vw, 66vw"
      width={width} height={height}
      loading="lazy"
      decoding="async"
      alt={project.imageAlt}
    />
  );
}

export function App() {
  const theme = useTheme();
  const [category, setCategory] = useState("Tous");
  const [activeId, setActiveId] = useState(() => projectFromHash(window.location.hash, projects) || projects[0].id);
  const [studyId, setStudyId] = useState(() => projectFromHash(window.location.hash, projects));
  const previousStudy = useRef(studyId);
  const homePosition = useRef({ top: null, hash: "#projets" });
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
    const sync = () => setStudyId(projectFromHash(window.location.hash, projects));
    window.addEventListener("hashchange", sync);
    window.addEventListener("popstate", sync);
    return () => { window.removeEventListener("hashchange", sync); window.removeEventListener("popstate", sync); };
  }, []);

  useEffect(() => {
    const previous = previousStudy.current;
    previousStudy.current = studyId;
    document.title = studyId ? `${projects.find((item) => item.id === studyId).title} · Étude de cas · Lem Israel Aroukoume` : "Lem Israel Aroukoume · Développeur Full-Stack";
    const frame = requestAnimationFrame(() => {
      if (studyId) {
        window.scrollTo({ top: 0, behavior: "instant" });
        document.getElementById("study-title")?.focus({ preventScroll: true });
      } else if (previous && homePosition.current.top !== null) {
        window.scrollTo({ top: homePosition.current.top, behavior: "instant" });
        document.getElementById(`read-case-${activeId}`)?.focus({ preventScroll: true });
      } else {
        const id = window.location.hash.slice(1);
        if (id && !id.includes("/")) document.getElementById(id)?.scrollIntoView({ block: "start", behavior: "instant" });
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [studyId]);

  const openStudy = (id) => {
    if (!studyId) homePosition.current = { top: window.scrollY, hash: window.location.hash || "#projets" };
    window.history.pushState({ project: id }, "", projectHref(id));
    setStudyId(id);
    setMenuOpen(false);
  };

  const closeStudy = () => {
    window.history.pushState({}, "", homePosition.current.top === null ? "#projets" : homePosition.current.hash);
    setStudyId(null);
  };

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

  if (studyId) {
    const project = projects.find((item) => item.id === studyId);
    return <div className="site-shell">
      <motion.div className="scroll-progress" style={{ scaleX: progress }} />
      <ProjectStudy key={studyId} project={project} projects={projects} theme={theme}
        onBack={closeStudy} onNavigate={openStudy} />
    </div>;
  }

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
                  <a className="project-visual-link" href={projectHref(activeProject.id)}
                    aria-label={`Découvrir l’étude de cas ${activeProject.title}`}
                    onClick={(event) => { if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) { event.preventDefault(); openStudy(activeProject.id); } }}>
                    <ProjectVisual project={activeProject} />
                  </a>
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

                  <a
                    id={`read-case-${activeProject.id}`}
                    className="text-button"
                    href={projectHref(activeProject.id)}
                    onClick={(event) => { if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) { event.preventDefault(); openStudy(activeProject.id); } }}
                  >
                    Lire l’étude de cas <ArrowUpRight aria-hidden="true" />
                  </a>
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


    </div>
  );
}
