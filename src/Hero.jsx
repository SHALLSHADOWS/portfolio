import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { ArrowRight, Github, MapPin, NavArrowLeft, NavArrowRight } from "iconoir-react";

const slides = [
  {
    label: "Construire",
    lines: ["Je transforme", "des métiers complexes", "en logiciels"],
    accent: "simples.",
    intro: "Je conçois des outils SaaS, des APIs robustes, des pipelines de données et des expériences IA qui font gagner du temps et rendent les décisions plus fiables.",
    image: "hero-workspace",
    alt: "Bureau dessiné avec un ordinateur, un cahier, une lampe et un schéma d’API",
    lamp: { x: "73%", y: "24%" },
    coffee: { left: "87%", top: "71%" },
    plant: { left: 11.5, top: 37.5, right: 25, bottom: 57.8 },
    screen: { left: "39%", top: "44%", width: "24.5%", height: "23%", transform: "skewX(7deg) rotate(-2deg)" },
  },
  {
    label: "Relier",
    lines: ["Je relie vos outils", "pour fluidifier", "votre"],
    accent: "activité.",
    intro: "Interfaces, APIs et données : je fais dialoguer vos outils pour que l’information circule et que vos équipes avancent dans le même sens.",
    image: "hero-connect",
    alt: "Illustration d’un ordinateur et de connexions entre une interface web, une API, une base de données et un mobile",
    lamp: { x: "73%", y: "52%" },
    coffee: { left: "69.5%", top: "78%" },
    plant: { left: 11.5, top: 54, right: 25, bottom: 74 },
    screen: { left: "36.7%", top: "57.5%", width: "24.4%", height: "22.5%", transform: "none" },
  },
  {
    label: "Automatiser",
    lines: ["J’automatise", "les tâches pour", "vous rendre du"],
    accent: "temps.",
    intro: "Je transforme les opérations répétitives en processus fiables : moins de manipulations, des données mieux préparées et du temps pour l’essentiel.",
    image: "hero-automate",
    alt: "Illustration d’un bureau avec un circuit automatisé reliant des documents à une liste de tâches terminées",
    lamp: { x: "73%", y: "45%" },
    screen: { left: "35.8%", top: "54%", width: "23.4%", height: "22%", transform: "none" },
  },
];

const screenPrograms = [
  "def build(value):\n  problem = understand(value)\n  data = model(problem)\n  api = ship(data)\n  impact = measure(api)\n  return impact\n\n# Une idée prend forme.\napp = build(your_idea)\napp.run()",
  "async function connect() {\n  const data = await api.get();\n  const model = map(data);\n  await sync(model);\n  return { status: 'ready' };\n}\n\n// Les outils se parlent.\nconnect();",
  "def automate(tasks):\n  for task in tasks:\n    data = prepare(task)\n    result = process(data)\n    save(result)\n  return time_saved\n\n# Du temps pour l’essentiel.\nautomate(workflow)",
];

function LivingScreen({ scene, running, reduced }) {
  const program = screenPrograms[scene];
  const [cursor, setCursor] = useState(24);
  useEffect(() => {
    setCursor(24);
    if (!running || reduced) return undefined;
    const timer = setInterval(() => setCursor((value) => value >= program.length + 70 ? 0 : value + 1), 70);
    return () => clearInterval(timer);
  }, [program, running, reduced]);
  const typed = program.slice(0, reduced ? program.length : Math.min(cursor, program.length));
  const lines = typed.split("\n").slice(-6);
  return <div className="screen-code" style={slides[scene].screen} aria-hidden="true">
    <pre>{lines.map((line, i) => <span className={/^\s*(#|\/\/)/.test(line) ? "code-comment" : "code-line"} key={i}>{line}{i === lines.length - 1 && <i className="code-caret" />}<br /></span>)}</pre>
  </div>;
}

export default function Hero({ mode }) {
  const section = useRef(null);
  const touch = useRef(null);
  const inView = useInView(section, { amount: 0.45 });
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [manualPause, setManualPause] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [visible, setVisible] = useState(!document.hidden);
  const [lampOverride, setLampOverride] = useState(null);
  const [pullDistance, setPullDistance] = useState(0);
  const pullGesture = useRef(null);
  const lampLit = lampOverride ?? mode === "night";
  const slide = slides[index];
  const automatic = !reduced && !manualPause;

  useEffect(() => {
    const onVisibility = () => setVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  useEffect(() => {
    if (!automatic || hovered || focused || !inView || !visible) return undefined;
    const timer = setTimeout(() => {
      setDirection(1);
      setIndex((value) => (value + 1) % slides.length);
    }, 8000);
    return () => clearTimeout(timer);
  }, [automatic, hovered, focused, inView, visible, index]);

  // Fetch the following scene only after the browser has finished its first load.
  useEffect(() => {
    if (!inView) return undefined;
    let timer;
    const preload = () => {
      timer = setTimeout(() => {
        const image = new Image();
        const small = matchMedia("(max-width: 820px)").matches;
        image.src = `${import.meta.env.BASE_URL}assets/${slides[(index + 1) % slides.length].image}${small ? "-800" : ""}.webp`;
      }, 1500);
    };
    if (document.readyState === "complete") preload();
    else window.addEventListener("load", preload, { once: true });
    return () => { clearTimeout(timer); window.removeEventListener("load", preload); };
  }, [index, inView]);

  const choose = (next) => {
    setManualPause(true);
    setDirection(next > index ? 1 : -1);
    setIndex((next + slides.length) % slides.length);
  };

  const toggleLamp = () => setLampOverride(!lampLit);
  const releaseCord = (event, activate = false) => {
    const started = pullGesture.current !== null;
    pullGesture.current = null;
    setPullDistance(0);
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    if (started && activate) toggleLamp();
  };

  return (
    <section ref={section} className="hero hero-carousel" id="top"
      aria-label="Présentation" aria-roledescription="carrousel"
      onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}
      onPointerDown={(event) => {
        if (event.target.closest("a, button")) return;
        touch.current = [event.clientX, event.clientY];
      }}
      onPointerUp={(event) => {
        if (!touch.current) return;
        const dx = event.clientX - touch.current[0];
        const dy = event.clientY - touch.current[1];
        if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.5) choose(index + (dx < 0 ? 1 : -1));
        touch.current = null;
      }}
      onPointerCancel={() => { touch.current = null; }}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
          event.preventDefault(); choose(index + (event.key === "ArrowRight" ? 1 : -1));
        }
      }}>
      <div className="hero-scene-window">
        <AnimatePresence initial={false} mode="wait" custom={direction}>
          <motion.div key={index} className="hero-scene" custom={direction}
            variants={{ enter: (d) => ({ opacity: 0, x: d * 36 }), center: { opacity: 1, x: 0 }, exit: (d) => ({ opacity: 0, x: d * -36 }) }}
            initial={reduced ? false : "enter"} animate="center" exit={reduced ? undefined : "exit"}
            transition={{ duration: reduced ? 0 : 0.38, ease: [0.22, 1, 0.36, 1] }}
            role="group" aria-roledescription="diapositive" aria-label={`${index + 1} sur 3 : ${slide.label}`}>
            <div className="hero-copy">
              <p className="location-line"><MapPin aria-hidden="true" />Ouagadougou / Remote</p>
              <h1>{slide.lines[0]}<br />{slide.lines[1]}<br />{slide.lines[2]} <em>{slide.accent}</em></h1>
              <p className="hero-intro">{slide.intro}</p>
              <div className="hero-actions">
                <a className="primary-action" href="#projets">Voir mes projets <ArrowRight aria-hidden="true" /></a>
                <a className="secondary-action" href="https://github.com/SHALLSHADOWS" target="_blank" rel="noreferrer"><Github aria-hidden="true" />GitHub</a>
              </div>
            </div>
            <div className="hero-art" data-lamp-on={lampLit} data-animate={inView && visible && !reduced}
              style={{ "--lamp-x": slide.lamp.x, "--lamp-y": slide.lamp.y,
                "--plant-clip": slide.plant ? `polygon(${slide.plant.left}% ${slide.plant.top}%, ${slide.plant.right}% ${slide.plant.top}%, ${slide.plant.right}% ${slide.plant.bottom}%, ${slide.plant.left}% ${slide.plant.bottom}%)` : "none",
                "--plant-cutout": slide.plant ? `polygon(evenodd, 0 0, 100% 0, 100% 100%, 0 100%, 0 0, ${slide.plant.left}% ${slide.plant.top}%, ${slide.plant.left}% ${slide.plant.bottom}%, ${slide.plant.right}% ${slide.plant.bottom}%, ${slide.plant.right}% ${slide.plant.top}%, ${slide.plant.left}% ${slide.plant.top}%, 0 0)` : "none",
                "--plant-pivot": slide.plant ? `${(slide.plant.left + slide.plant.right) / 2}% ${slide.plant.bottom}%` : "center",
              }}>
              <img className="hero-art-base" src={`${import.meta.env.BASE_URL}assets/${slide.image}.webp`}
                srcSet={`${import.meta.env.BASE_URL}assets/${slide.image}-800.webp 800w, ${import.meta.env.BASE_URL}assets/${slide.image}.webp 1664w`}
                sizes="(max-width: 820px) calc(100vw - 36px), 46vw"
                width="1664" height="944" draggable={false} alt={slide.alt} fetchPriority={index === 0 ? "high" : "auto"} decoding="async" />
              {slide.plant && <div className="plant-foliage" aria-hidden="true">
                <img src={`${import.meta.env.BASE_URL}assets/${slide.image}.webp`}
                  srcSet={`${import.meta.env.BASE_URL}assets/${slide.image}-800.webp 800w, ${import.meta.env.BASE_URL}assets/${slide.image}.webp 1664w`}
                  sizes="(max-width: 820px) calc(100vw - 36px), 46vw"
                  width="1664" height="944" alt="" draggable={false} decoding="async" />
              </div>}
              <LivingScreen key={index} scene={index} running={inView && visible} reduced={reduced} />
              {mode === "night" && (
                <button className="lamp-switch" type="button" role="switch"
                  aria-checked={lampLit} aria-label={lampLit ? "Éteindre la lampe" : "Allumer la lampe"}
                  onClick={toggleLamp}>
                  <span className="lamp-switch-track" aria-hidden="true"><span /></span>
                  Lampe {lampLit ? "allumée" : "éteinte"}
                </button>
              )}
              {slide.coffee && <svg className="coffee-steam" viewBox="0 0 80 120" fill="none" aria-hidden="true"
                style={{ "--cup-x": slide.coffee.left, "--cup-y": slide.coffee.top }}>
                <path d="M25 116 C9 99 39 87 25 69 S12 43 26 25" />
                <path d="M40 116 C56 96 26 86 40 66 S54 41 40 16" />
                <path d="M54 116 C40 100 67 88 54 72 S43 48 55 32" />
                <path d="M33 116 C48 98 20 81 34 61 S47 36 35 12" />
                <path d="M46 116 C30 95 59 77 45 55 S32 34 44 20" />
              </svg>}
              <div className="lamp-beam" aria-hidden="true" />
              <div className="lamp-bulb" aria-hidden="true" />
              <div className="desk-glow" aria-hidden="true" />
              <button className="lamp-pull" type="button"
                aria-label={lampLit ? "Éteindre la lampe" : "Allumer la lampe"}
                aria-pressed={lampLit}
                data-pulling={pullDistance > 0}
                style={{ "--pull-distance": `${pullDistance}px` }}
                onPointerDown={(event) => {
                  if (event.button !== 0 || !event.isPrimary) return;
                  pullGesture.current = event.clientY;
                  event.currentTarget.setPointerCapture(event.pointerId);
                  setPullDistance(8);
                }}
                onPointerMove={(event) => {
                  if (pullGesture.current === null) return;
                  setPullDistance(Math.min(34, Math.max(0, event.clientY - pullGesture.current) + 8));
                }}
                onPointerUp={(event) => releaseCord(event, true)}
                onPointerCancel={(event) => releaseCord(event)}
                onLostPointerCapture={() => { pullGesture.current = null; setPullDistance(0); }}
                onClick={(event) => { if (event.detail === 0) toggleLamp(); }}>
                <span className="lamp-pull-cord" aria-hidden="true">
                  <span className="lamp-pull-thread" />
                  <span className="lamp-pull-handle" />
                </span>
                <span className="lamp-pull-hint" aria-hidden="true">{lampLit ? "↓ Tirer pour éteindre" : "↓ Tirer pour allumer"}</span>
              </button>
              <span className="night-note" aria-hidden="true">{lampLit ? "La nuit, les idées restent allumées." : "La lampe se repose. Les idées continuent."}</span>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="hero-footer">
        <div className="hero-pagination" aria-label="Navigation de la présentation">
          <button className="icon-button" aria-label="Présentation précédente" onClick={() => choose(index - 1)}><NavArrowLeft /></button>
          <div className="hero-dots">{slides.map((item, i) => <button key={item.label} aria-label={`Afficher ${item.label}`} aria-pressed={i === index} onClick={() => choose(i)}><span>{String(i + 1).padStart(2, "0")}</span>{item.label}</button>)}</div>
          <button className="icon-button" aria-label="Présentation suivante" onClick={() => choose(index + 1)}><NavArrowRight /></button>
          <button className="hero-play" aria-label={automatic ? "Mettre le diaporama en pause" : "Reprendre le diaporama"} onClick={() => setManualPause((value) => !value)} disabled={!!reduced}>{automatic ? "Ⅱ" : "▶"}</button>
        </div>

      </div>
      <p className="sr-only" aria-live={manualPause ? "polite" : "off"}>{index + 1} / 3 — {slide.label}</p>
    </section>
  );
}
