import { useEffect, useState } from "react";
import { modeAtHour } from "./hero-clock.mjs";

export function useTheme() {
  const [preference, setPreference] = useState(() => {
    try {
      const saved = localStorage.getItem("portfolio-theme");
      return saved === "day" || saved === "night" ? saved : "auto";
    } catch { return "auto"; }
  });
  const [localMode, setLocalMode] = useState(() => modeAtHour(new Date().getHours()));
  const mode = preference === "auto" ? localMode : preference;

  useEffect(() => {
    const update = () => setLocalMode(modeAtHour(new Date().getHours()));
    const timer = setInterval(update, 60_000);
    document.addEventListener("visibilitychange", update);
    return () => { clearInterval(timer); document.removeEventListener("visibilitychange", update); };
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = mode;
    try { localStorage.setItem("portfolio-theme", preference); } catch { /* Storage may be disabled. */ }
  }, [mode, preference]);

  return { mode, preference, setPreference };
}

export function ThemeSwitcher({ preference, onChange }) {
  return <div className="theme-switcher" role="group" aria-label="Thème d’apparence">
    <span className="theme-label">Thème</span>
    {[
      ["day", "☀", "Clair", "Thème clair"],
      ["night", "☾", "Sombre", "Thème sombre"],
      ["auto", "◷", "Auto", "Thème automatique selon l’heure locale"],
    ].map(([value, icon, label, title]) => <button key={value} type="button"
      title={title} aria-label={title} aria-pressed={preference === value} onClick={() => onChange(value)}>
      <span aria-hidden="true">{icon}</span><span className="theme-choice-label">{label}</span>
    </button>)}
  </div>;
}
