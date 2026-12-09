import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, OpenNewWindow, Pause, Play, NavArrowRight } from "iconoir-react";
import { ThemeSwitcher } from "./theme.jsx";
import { stories } from "./project-stories.mjs";
import { projectHref } from "./project-navigation.mjs";
import "./project-study.css";

function Gear({ x, y, radius }) {
  const points = Array.from({ length: 48 }, (_, i) => {
    const a = i / 48 * Math.PI * 2;
    const r = radius * ([0, 3].includes(i % 4) ? 0.78 : 1);
    return `${x + Math.cos(a) * r},${y + Math.sin(a) * r}`;
  }).join(" ");
  return <g><polygon points={points} /><circle cx={x} cy={y} r={radius * .38} /></g>;
}

// Small mechanical drawings are editable vectors, not a looped video or a live API.
function WorkshopGlyph({ kind }) {
  return <g className={`workshop-glyph glyph-${kind}`} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    {kind === "gears" && <>
      <g className="motor-turn"><Gear x={-9} y={-4} radius={19} /></g>
      <g className="motor-turn reverse"><Gear x={16} y={14} radius={12} /></g>
      <path d="M-31 24h58M-26 24v7h48v-7" />
    </>}
    {kind === "camera" && <>
      <path d="M-27-17h41v29h-41zM14-9l15-8v29l-15-7M-8 12v15M-21 27H6" />
      <circle cx={-8} cy={-3} r={8} /><path className="camera-scan" d="M31-26q19 23 0 46M39-32q24 28 0 58" />
    </>}
    {kind === "approval" && <>
      <path d="M-21-29H9l12 12v44h-42zM9-29v12h12M-12-8H9M-12 0H3" />
      <g className="approval-stamp"><circle cx={11} cy={16} r={16} /><path d="M2 15l6 6 12-13" /></g>
    </>}
    {kind === "ticket" && <>
      <path d="M-32-20H32v12a8 8 0 0 0 0 16v12h-64V8a8 8 0 0 0 0-16zM-5-18v36" />
      <g className="ticket-code"><path d="M5-11h9v9H5zM19-11h7v7h-7zM5 3h7v8H5zM17 3h9v9h-9z" /><path d="M-25-7h12M-25 2h9M-25 11h12" /></g>
    </>}
    {kind === "branch" && <>
      <path d="M-16-24v48M-16 13Q18 13 18-9v-8" />
      <circle cx={-16} cy={-25} r={6} /><circle cx={-16} cy={25} r={6} /><circle className="branch-commit" cx={18} cy={-23} r={6} />
    </>}
    {kind === "phone" && <>
      <rect x={-18} y={-31} width={36} height={62} rx={5} /><path d="M-7-25H7M-3 25H3M-10-8h20v17h-20z" />
      <path className="phone-wave" d="M23-18q17 15 0 30M29-24q24 21 0 42" />
      <path d="M-6-1l4 4 8-8" />
    </>}
    {kind === "scan" && <>
      <path d="M-27-28H5l12 12v37h-44zM5-28v12h12M-19-4H7M-19 4H2M-19 12H7" />
      <path className="scan-line" d="M-33-14H24" /><path d="M12 10h22v18H22l-7 6v-6h-3z" />
    </>}
    {kind === "ball" && <>
      <g className="court-ball"><circle r={22} /><path d="M-22 0h44M0-22v44M-16-15q29 15 0 30M16-15q-29 15 0 30" /></g>
      <ellipse className="court-shadow" cx={0} cy={32} rx={22} ry={3} />
    </>}
  </g>;
}

function SceneInk({ kind, ratio, running }) {
  const h = 1000 / ratio;
  const point = (x, y) => `translate(${x * 10} ${y * h / 100})`;
  return <svg className="study-live-ink" viewBox={`0 0 1000 ${h}`} fill="none" aria-hidden="true">
    {kind === "gears" && <g transform={point(28.2, 69)}>
      <ellipse className="ink-paper" rx="39" ry="35" />
      <g className="motor-turn"><Gear x={-9} y={-4} radius={23} /></g>
      <g className="motor-turn reverse"><Gear x={21} y={15} radius={15} /></g>
    </g>}
    {kind === "camera" && <g transform={point(13, 40)} className="camera-scan"><path d="M5-18q31 18 0 36M16-25q43 25 0 50" /></g>}
    {kind === "approval" && <g transform={point(79, 57)} className="approval-stamp"><circle r="16" className="ink-paper" /><path d="M-9 0l6 7 14-16" /></g>}
    {kind === "ticket" && <g transform={point(62, 69)}><path className="scan-line" d="M-22 0h44" /><path d="M-24 5v-8h8M24 5v-8h-8M-24 38v8h8M24 38v8h-8" /></g>}
    {kind === "branch" && running && <circle r="5" className="ink-packet"><animateMotion dur="3s" repeatCount="indefinite" path={`M500 ${h*.725}H840`} /></circle>}
    {kind === "phone" && <g transform={point(75, 55)} className="phone-wave"><path d="M-19 0q19-18 38 0M-12 7q12-12 24 0M-5 13q5-5 10 0" /></g>}
    {kind === "scan" && <g transform={point(12, 51)}><path className="scan-line" d="M0 0h100" /></g>}
    {kind === "ball" && <g transform={point(76, 14.5)}><circle r="43" className="ink-paper" /><g transform="scale(1.4)"><WorkshopGlyph kind="ball" /></g></g>}
  </svg>;
}

function ProjectScene({ project, story }) {
  const target = useRef(null);
  const inView = useInView(target, { amount: .2 });
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [visible, setVisible] = useState(!document.hidden);
  const running = playing && inView && visible && !reduced;
  const [width, height] = project.imageSize || [1536, 1024];
  const step = story.steps[active];
  const count = story.steps.length;
  const x = (i) => 80 + i * 840 / (count - 1);

  useEffect(() => {
    const update = () => setVisible(!document.hidden);
    document.addEventListener("visibilitychange", update);
    return () => document.removeEventListener("visibilitychange", update);
  }, []);

  useEffect(() => {
    if (!running) return undefined;
    const timer = setTimeout(() => {
      if (active < count - 1) setActive((value) => value + 1);
      else setPlaying(false);
    }, 5200);
    return () => clearTimeout(timer);
  }, [running, active, count]);

  const choose = (index) => { setPlaying(false); setActive(index); };
  const toggle = () => {
    if (reduced) { choose((active + 1) % count); return; }
    if (active === count - 1 && !playing) setActive(0);
    setPlaying((value) => !value);
  };

  return <section ref={target} className="study-workshop" aria-label={story.workshop}>
    <div className="study-workshop-bar">
      <div><span className="study-label">{story.workshop}</span><p>Parcours illustré · {count} étapes</p></div>
      <div className="study-playback">
        <button className="study-play-button" onClick={toggle} type="button">
          {playing && !reduced ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
          {reduced ? "Étape suivante" : playing ? "Mettre en pause" : active === count - 1 ? "Rejouer le parcours" : "Lancer le parcours"}
        </button>
        <button className="study-step-next" onClick={() => choose((active + 1) % count)} type="button" aria-label="Étape suivante du parcours"><NavArrowRight aria-hidden="true" /></button>
      </div>
    </div>
    <div className="study-stage" data-running={running} data-kind={story.kind}>
      <div className="study-image-paper">
        <div className="study-drawing" style={{ "--image-ratio": width / height }}>
          <img className="study-architecture" src={project.image}
          srcSet={`${project.image.replace('.webp', '-800.webp')} 800w, ${project.image} ${width}w`}
          sizes="(max-width: 820px) calc(100vw - 36px), min(90vw, 1400px)"
          width={width} height={height} alt={project.imageAlt} fetchPriority="high" decoding="async" />
          <SceneInk kind={story.kind} ratio={width / height} running={running} />
        </div>
      </div>
      <svg className="study-machine" viewBox="0 0 1000 132" aria-hidden="true">
        <path className="machine-track" d="M80 68H920" />
        <path className="machine-progress" d={`M80 68H${x(active)}`} />
        {running && active < count - 1 && <circle className="machine-packet" r="4">
          <animateMotion dur="2s" repeatCount="indefinite" path={`M${x(active)} 68H${x(active + 1)}`} />
        </circle>}
        {story.steps.map((item, i) => <g key={item[0]} transform={`translate(${x(i)} 68)`} className={i === active ? "is-current" : i < active ? "is-complete" : ""}>
          {i === active ? <><circle className="machine-halo" r="43" /><WorkshopGlyph kind={story.kind} /></> : <>
            <circle className="machine-stop" r="17" />
            <text textAnchor="middle" y="5">{i < active ? "✓" : String(i + 1).padStart(2, "0")}</text>
          </>}
        </g>)}
      </svg>
    </div>
    <div className="study-steps" style={{ "--steps": count }} role="group" aria-label="Explorer les étapes du projet">
      {story.steps.map((item, i) => <button key={item[0]} type="button" aria-pressed={i === active} onClick={() => choose(i)}>
        <span>{String(i + 1).padStart(2, "0")}</span>{item[0]}
      </button>)}
    </div>
    <div className="study-step-caption" aria-live={playing ? "off" : "polite"} aria-atomic="true">
      <span className="study-step-index">{String(active + 1).padStart(2, "0")}<small> / {String(count).padStart(2, "0")}</small></span>
      <div><h3>{step[1]}</h3><p>{step[2]}</p></div>
    </div>
    <a className="study-original" href={project.image} target="_blank" rel="noreferrer">Voir le schéma original <OpenNewWindow aria-hidden="true" /></a>
  </section>;
}

export default function ProjectStudy({ project, projects, theme, onBack, onNavigate }) {
  const story = stories[project.id];
  const index = projects.findIndex((item) => item.id === project.id);
  const next = projects[(index + 1) % projects.length];
  const reduced = useReducedMotion();
  const follow = (event, id) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault(); onNavigate(id);
  };
  const chapter = (id) => document.getElementById(id)?.scrollIntoView({ behavior: reduced ? "instant" : "smooth", block: "start" });

  return <>
    <header className="study-topbar"><div>
      <a className="study-back" href="#projets" onClick={(event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault(); onBack();
      }}><ArrowLeft aria-hidden="true" /><span>Retour aux projets</span></a>
      <span className="study-edition">LE CAHIER / {String(index + 1).padStart(2, "0")} — {String(projects.length).padStart(2, "0")}</span>
      <ThemeSwitcher preference={theme.preference} onChange={theme.setPreference} />
    </div></header>

    <main className="project-study">
      <div className="study-intro">
        <div><p className="study-label">{project.kicker}</p><h1 id="study-title" tabIndex={-1}>{project.title}</h1><p className="study-headline">{story.headline}</p></div>
        <div className="study-intro-note"><p>{project.summary}</p><span>{project.categories.join(" / ")}</span></div>
      </div>

      <ProjectScene project={project} story={story} />

      <nav className="study-chapters" aria-label="Chapitres de l’étude de cas">
        <span>DANS CE CAHIER</span>
        <button onClick={() => chapter("study-context")}>01 Le contexte</button>
        <button onClick={() => chapter("study-build")}>02 La construction</button>
        <button onClick={() => chapter("study-results")}>03 Le résultat</button>
      </nav>

      <div className="study-reading">
        <div className="study-prose">
          <section id="study-context" className="study-chapter">
            <p className="study-label">01 / Le point de départ</p><h2>Le problème à résoudre.</h2><p className="study-large-copy">{project.challenge}</p>
          </section>
          <section id="study-build" className="study-chapter">
            <p className="study-label">02 / Les choix de construction</p><h2>Du besoin au système.</h2><p className="study-large-copy">{project.response}</p>
            <div className="study-decisions">{story.decisions.map(([title, copy], i) => <article key={title}><span>{String(i + 1).padStart(2, "0")}</span><div><h3>{title}</h3><p>{copy}</p></div></article>)}</div>
            {project.details && <div className="study-perimeter"><h3>Le périmètre en pratique</h3>{project.details.map((detail) => <article key={detail.title}><h4>{detail.title}</h4><p>{detail.text}</p></article>)}</div>}
          </section>
          <section id="study-results" className="study-chapter">
            <p className="study-label">03 / Résultat et état du projet</p><h2>Ce qui a pris forme.</h2><p className="study-large-copy">{project.impact}</p>
            <p className="study-status-note">{story.boundary}</p>
            {project.href ? <a className="primary-action" href={project.href} target="_blank" rel="noreferrer">Explorer le dépôt <OpenNewWindow aria-hidden="true" /></a> : project.note && <p className="study-private-note">{project.note}</p>}
          </section>
        </div>
        <aside className="study-facts" aria-label="Repères du projet">
          <p className="study-label">Mon rôle</p><h3>{project.role}</h3>
          <div className="study-facts-rule" />
          <p className="study-label">Les outils du système</p><ul className="study-technologies">{project.stack.map((item) => <li key={item}>{item}</li>)}</ul>
          <div className="study-facts-rule" />
          <p className="study-label">Les points clés</p><ul className="study-keypoints">{project.bullets.map((item) => <li key={item}>{item}</li>)}</ul>
          <p className="study-illustration-note">Le parcours animé explique le fonctionnement du projet. Il ne lance pas de traitement réel.</p>
        </aside>
      </div>

      <a className="study-next-project" href={projectHref(next.id)} onClick={(event) => follow(event, next.id)}>
        <div><span className="study-label">La feuille suivante / {String((index + 1) % projects.length + 1).padStart(2, "0")}</span><h2>{next.title}</h2><p>{next.kicker}</p></div><ArrowRight aria-hidden="true" />
      </a>
      <footer className="study-footer"><button onClick={onBack}><ArrowLeft aria-hidden="true" />Tous les projets</button><span>Lem Israel Aroukoume · Le cahier de conception</span></footer>
    </main>
  </>;
}
