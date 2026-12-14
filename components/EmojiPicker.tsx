"use client";
import { useEffect, useMemo, useRef, useState } from "react";

type Item = [emoji: string, words: string, code?: string];
type Data = Record<string, Item[]>;
type El = HTMLTextAreaElement | HTMLInputElement;

const FE: Item[] = [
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

const CATS: { id: string; icon: string; label: string }[] = [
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

/** Nombre del emoji para mostrar (lo que va antes de "|"; el resto son palabras de búsqueda). */
function label(it: Item) {
  const name = it[1].split("|")[0].split(" ").slice(0, it[1].includes("|") ? 99 : 2).join(" ");
  return name ? name[0].toUpperCase() + name.slice(1) : "Reciente";
}

/** Nombre del archivo Twemoji (igual que en scripts/emojis/build.py). */
function twCode(emoji: string) {
  const e = emoji.includes("‍") ? emoji : emoji.replace(/️/g, "");
  return [...e].map((c) => c.codePointAt(0)!.toString(16)).join("-");
}

/** Emoji como imagen uniforme (Twemoji); si no carga, se muestra el del sistema. */
function Emo({ e, code, size }: { e: string; code?: string; size: number }) {
  const [fail, setFail] = useState(false);
  if (fail) return <span style={{ fontSize: size * 0.85, lineHeight: 1 }}>{e}</span>;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={`/emojis/tw/${code ?? twCode(e)}.svg`} alt={e} width={size} height={size} loading="lazy" draggable={false} onError={() => setFail(true)} />
  );
}

type Props = {
  target: React.RefObject<El | null>;
  value: string;
  onChange: (v: string) => void;
  maxLength?: number;
  /** Solo el ícono, sin la palabra "Emojis" (para espacios pequeños como el chat). */
  compact?: boolean;
};

/** Botón 😊 que abre un panel de emojis por categorías, con buscador en español. */
export default function EmojiPicker({ target, value, onChange, maxLength, compact }: Props) {
  const [open, setOpen] = useState(false);
  const [data, setData] = useState<Data | null>(null);
  const [active, setActive] = useState("fe");
  const [q, setQ] = useState("");
  const [recent, setRecent] = useState<string[]>([]);
  const [hover, setHover] = useState<Item | null>(null);
  const panel = useRef<HTMLDivElement>(null);
  const body = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    try {
      const r = JSON.parse(localStorage.getItem(RECENT_KEY) ?? "[]");
      if (Array.isArray(r)) setRecent(r.filter((x) => typeof x === "string").slice(0, 24));
    } catch {}
    loadData().then(setData).catch(() => setData({}));
    requestAnimationFrame(() => panel.current?.scrollIntoView({ block: "nearest", behavior: "smooth" }));
  }, [open]);

  const sections = useMemo(() => {
    const list: { id: string; label: string; items: Item[] }[] = [];
    if (recent.length) list.push({ id: "recientes", label: "Recientes", items: recent.map((e) => [e, ""]) });
    list.push({ id: "fe", label: "Fe", items: FE });
    for (const c of CATS.slice(2)) list.push({ id: c.id, label: c.label, items: data?.[c.id] ?? [] });
    return list;
  }, [data, recent]);

  const results = useMemo<Item[]>(() => {
    if (!q.trim()) return [];
    const words = norm(q).split(/\s+/).filter(Boolean);
    const seen = new Set<string>();
    return sections
      .flatMap((s) => s.items)
      .filter(([e, w]) => {
        if (!w || seen.has(e)) return false;
        const ok = words.every((x) => norm(w).includes(x));
        if (ok) seen.add(e);
        return ok;
      })
      .slice(0, 200);
  }, [q, sections]);

  function jump(id: string) {
    setQ("");
    setActive(id);
    requestAnimationFrame(() => {
      const el = body.current?.querySelector<HTMLElement>(`[data-sec="${id}"]`);
      if (el && body.current) body.current.scrollTo({ top: el.offsetTop - body.current.offsetTop, behavior: "smooth" });
    });
  }

  function onScroll() {
    const b = body.current;
    if (!b || q) return;
    let current = active;
    for (const el of b.querySelectorAll<HTMLElement>("[data-sec]")) {
      if (el.offsetTop - b.offsetTop - 8 <= b.scrollTop) current = el.dataset.sec!;
    }
    if (current !== active) setActive(current);
  }

  function pick([emoji]: Item) {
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
    const r = [emoji, ...recent.filter((x) => x !== emoji)].slice(0, 24);
    try {
      localStorage.setItem(RECENT_KEY, JSON.stringify(r));
    } catch {}
  }

  const grid = (items: Item[]) => (
    <div className="emoji-grid">
      {items.map((it) => (
        <button
          key={it[0]}
          type="button"
          className="emoji"
          onClick={() => pick(it)}
          onMouseEnter={() => setHover(it)}
          onFocus={() => setHover(it)}
          aria-label={it[1] ? label(it) : it[0]}
        >
          <Emo e={it[0]} code={it[2]} size={30} />
        </button>
      ))}
    </div>
  );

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
        <Emo e="😊" size={22} />
        {!compact && <span className="emoji-btn-text">Emojis</span>}
      </button>
      {open && (
        <div ref={panel} className="emoji-panel" role="dialog" aria-label="Elegir emoji">
          <div className="emoji-tabs" role="tablist">
            {CATS.filter((c) => c.id !== "recientes" || recent.length).map((c) => (
              <button
                key={c.id}
                type="button"
                role="tab"
                aria-selected={!q && active === c.id}
                title={c.label}
                className={`emoji-tab${!q && active === c.id ? " on" : ""}`}
                onClick={() => jump(c.id)}
              >
                <Emo e={c.icon} size={22} />
              </button>
            ))}
          </div>
          <div className="emoji-search-wrap">
            <span aria-hidden="true">🔍</span>
            <input
              className="emoji-search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Buscar emoji: corazón, orar, feliz…"
              aria-label="Buscar emoji"
            />
            {q && (
              <button type="button" className="emoji-clear" onClick={() => setQ("")} aria-label="Borrar búsqueda">×</button>
            )}
          </div>
          <div ref={body} className="emoji-body" onScroll={onScroll}>
            {q ? (
              <section>
                <p className="emoji-title">Resultados</p>
                {results.length ? grid(results) : <p className="emoji-empty">No encontré ese emoji. Prueba con otra palabra.</p>}
              </section>
            ) : (
              sections.map((s) => (
                <section key={s.id} data-sec={s.id}>
                  <p className="emoji-title">{s.label}</p>
                  {s.items.length ? grid(s.items) : <p className="emoji-empty">Cargando…</p>}
                </section>
              ))
            )}
          </div>
          <div className="emoji-foot">
            {hover ? (
              <>
                <Emo e={hover[0]} code={hover[2]} size={34} />
                <span className="emoji-foot-name">{label(hover)}</span>
              </>
            ) : (
              <span className="emoji-foot-name">Toca un emoji para ponerlo</span>
            )}
            <a className="emoji-credit" href="https://github.com/jdecked/twemoji" target="_blank" rel="noopener noreferrer">
              Twemoji · CC BY 4.0
            </a>
          </div>
        </div>
      )}
    </>
  );
}
