"use client";
import { useEffect, useMemo, useRef, useState } from "react";

type Data = Record<string, [string, string][]>;
type El = HTMLTextAreaElement | HTMLInputElement;

const FE: [string, string][] = [
  "🙏 orar oración manos juntas gracias", "✝️ cruz cristo jesús", "⛪ iglesia templo", "📖 biblia libro palabra",
  "🕊️ paloma espíritu santo paz", "❤️ corazón amor", "🔥 fuego espíritu avivamiento", "✨ brillos gloria",
  "🙌 manos alabanza aleluya gloria", "😇 ángel aureola", "👼 ángel bebé", "🌅 amanecer nuevo día esperanza",
  "🌈 arcoíris promesa pacto", "⭐ estrella", "👑 corona rey reino", "🍞 pan vida santa cena", "🍇 uvas fruto vid",
  "🐑 oveja cordero pastor", "🕯️ vela luz", "💒 boda matrimonio", "💛 corazón amarillo", "🤍 corazón blanco pureza",
  "💙 corazón azul", "🤗 abrazo", "😊 feliz sonrisa", "🥹 emoción lágrimas gratitud", "😭 llorar", "💪 fuerza fortaleza",
  "🎶 música alabanza adoración", "🎵 nota música", "☀️ sol luz", "⛰️ monte montaña", "🌊 mar agua", "🌿 hoja vida",
  "🌻 girasol", "💐 flores", "🫶 manos corazón amor", "👐 manos abiertas", "🤲 manos ofrenda oración", "🌟 estrella brillante luz",
].map((s) => {
  const i = s.indexOf(" ");
  return [s.slice(0, i), s.slice(i + 1)];
});

const TABS: { id: string; icon: string; label: string }[] = [
  { id: "recientes", icon: "🕘", label: "Recientes" },
  { id: "fe", icon: "🙏", label: "Fe" },
  { id: "caras", icon: "😊", label: "Caras y emociones" },
  { id: "personas", icon: "👋", label: "Personas" },
  { id: "naturaleza", icon: "🌿", label: "Animales y naturaleza" },
  { id: "comida", icon: "🍎", label: "Comida y bebida" },
  { id: "lugares", icon: "🚗", label: "Viajes y lugares" },
  { id: "actividades", icon: "⚽", label: "Actividades" },
  { id: "objetos", icon: "💡", label: "Objetos" },
  { id: "simbolos", icon: "💟", label: "Símbolos" },
  { id: "banderas", icon: "🏳️", label: "Banderas" },
];

const RECENT_KEY = "emojis-recientes";
let cache: Promise<Data> | null = null;
const loadData = () => (cache ??= fetch("/emojis/es.json").then((r) => r.json()));
const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

type Props = {
  target: React.RefObject<El | null>;
  value: string;
  onChange: (v: string) => void;
  maxLength?: number;
  /** Solo el ícono, sin la palabra "Emojis" (para espacios pequeños como el chat). */
  compact?: boolean;
};

/** Botón 😊 que abre un panel de emojis (por categorías, con buscador en español). */
export default function EmojiPicker({ target, value, onChange, maxLength, compact }: Props) {
  const [open, setOpen] = useState(false);
  const [data, setData] = useState<Data | null>(null);
  const [tab, setTab] = useState("fe");
  const [q, setQ] = useState("");
  const [recent, setRecent] = useState<string[]>([]);
  const search = useRef<HTMLInputElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    try {
      const r = JSON.parse(localStorage.getItem(RECENT_KEY) ?? "[]");
      if (Array.isArray(r)) setRecent(r.filter((x) => typeof x === "string").slice(0, 32));
    } catch {}
    loadData().then(setData).catch(() => setData({}));
    requestAnimationFrame(() => panel.current?.scrollIntoView({ block: "nearest", behavior: "smooth" }));
  }, [open]);

  const list = useMemo<[string, string][]>(() => {
    if (q.trim()) {
      const words = norm(q).split(/\s+/).filter(Boolean);
      const all = [...FE, ...Object.values(data ?? {}).flat()];
      const seen = new Set<string>();
      return all.filter(([e, w]) => {
        if (seen.has(e)) return false;
        const n = norm(w);
        const ok = words.every((x) => n.includes(x));
        if (ok) seen.add(e);
        return ok;
      }).slice(0, 160);
    }
    if (tab === "fe") return FE;
    if (tab === "recientes") return recent.map((e) => [e, ""]);
    return data?.[tab] ?? [];
  }, [q, tab, data, recent]);

  function pick(emoji: string) {
    const el = target.current;
    const start = el?.selectionStart ?? value.length;
    const end = el?.selectionEnd ?? value.length;
    const next = value.slice(0, start) + emoji + value.slice(end);
    if (maxLength && next.length > maxLength) return;
    onChange(next);
    requestAnimationFrame(() => {
      if (!el) return;
      el.focus();
      const pos = start + emoji.length;
      el.setSelectionRange(pos, pos);
    });
    const r = [emoji, ...recent.filter((x) => x !== emoji)].slice(0, 32);
    setRecent(r);
    try {
      localStorage.setItem(RECENT_KEY, JSON.stringify(r));
    } catch {}
  }

  const title = q.trim() ? "Resultados" : TABS.find((t) => t.id === tab)?.label;

  return (
    <>
      <button
        type="button"
        className={`emoji-btn${open ? " on" : ""}`}
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label={open ? "Cerrar emojis" : "Poner emojis"}
        title="Emojis"
      >
        😊{!compact && <span className="emoji-btn-text">Emojis</span>}
      </button>
      {open && (
        <div ref={panel} className="emoji-panel" role="dialog" aria-label="Elegir emoji">
          <div className="emoji-tabs" role="tablist">
            {TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={!q && tab === t.id}
                title={t.label}
                className={`emoji-tab${!q && tab === t.id ? " on" : ""}`}
                onClick={() => {
                  setQ("");
                  setTab(t.id);
                }}
              >
                {t.icon}
              </button>
            ))}
          </div>
          <input
            ref={search}
            className="emoji-search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Buscar emoji (ej.: corazón, orar, feliz)"
            aria-label="Buscar emoji"
          />
          <p className="emoji-title">{title}</p>
          <div className="emoji-grid">
            {!data && tab !== "fe" && tab !== "recientes" && !q && <span className="muted small">Cargando…</span>}
            {list.length === 0 && (data || tab === "recientes") && (
              <span className="muted small">{tab === "recientes" && !q ? "Aún no has usado emojis." : "No encontré ese emoji."}</span>
            )}
            {list.map(([e, w]) => (
              <button key={e} type="button" className="emoji" onClick={() => pick(e)} title={w.split(" ")[0] || e} aria-label={w || e}>
                {e}
              </button>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
