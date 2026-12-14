"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import Avatar from "./Avatar";
import EmojiPicker from "./EmojiPicker";
import { AVISO_GROSERIAS, tieneGroserias } from "@/lib/groserias";
import { moderationMessage } from "@/lib/moderation";
import { OPEN_THOUGHT_EVENT, THOUGHT_POSTED_EVENT, type QuickKind } from "@/lib/pensar";
import { supabase } from "@/lib/supabase";
import { useSession } from "@/lib/useSession";

const TEXTS: Record<QuickKind, { title: string; placeholder: string; button: string; done: string; max: number; home: string; note?: string }> = {
  pensamiento: {
    title: "¿Qué estás pensando?",
    placeholder: "Escribe lo que Dios pone en tu corazón en este momento…",
    button: "Publicar en una nube",
    done: "☁️ ¡Listo! Tu pensamiento ya flota en una nube de la página principal. Allí lo verán durante las próximas 24 horas.",
    max: 500,
    note: "☁️ Tu pensamiento flotará en el cielo de Refugio de Vida durante 24 horas, para que otros lo lean y se animen contigo. Después se guardará con cariño, pero ya no se verá en la página principal.",
    home: "/",
  },
  testimonio: {
    title: "Cuenta tu testimonio",
    placeholder: "¿Qué hizo Dios en tu vida? Cuéntalo con tus palabras…",
    button: "Publicar testimonio",
    done: "🔥 ¡Gloria a Dios! Tu testimonio ya está publicado.",
    max: 2000,
    home: "/testimonios",
  },
};

/** Cuadro rápido "¿Qué estás pensando?" que publica el pensamiento como una nube. */
export default function ThoughtModal() {
  const { session, profile } = useSession();
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [kind, setKind] = useState<QuickKind>("pensamiento");
  const [text, setText] = useState("");
  const [anon, setAnon] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const area = useRef<HTMLTextAreaElement>(null);

  const close = useCallback(() => {
    setOpen(false);
    setError("");
    setDone(false);
  }, []);

  useEffect(() => {
    const onOpen = (e: Event) => {
      setKind((e as CustomEvent<QuickKind>).detail ?? "pensamiento");
      setAnon(false);
      setOpen(true);
    };
    window.addEventListener(OPEN_THOUGHT_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_THOUGHT_EVENT, onOpen);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    area.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, close]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const content = text.trim();
    if (!content) return;
    if (tieneGroserias(content)) return setError(AVISO_GROSERIAS);
    const t = TEXTS[kind];
    setBusy(true);
    setError("");
    const { error } = await supabase.from("posts").insert({ content, kind, is_anonymous: kind === "testimonio" && anon });
    setBusy(false);
    if (error) return setError(moderationMessage(error) ?? "No se pudo publicar. Intenta de nuevo.");
    setText("");
    setAnon(false);
    setDone(true);
    window.dispatchEvent(new Event(THOUGHT_POSTED_EVENT));
    if (pathname !== t.home && pathname !== "/") router.push(t.home);
    setTimeout(close, 1600);
  }

  if (!open) return null;
  const t = TEXTS[kind];
  const ofensivo = tieneGroserias(text);
  const name = profile?.display_name ?? null;

  return (
    <div className="overlay" onClick={close}>
      <div className={`modal thought thought-${kind}`} role="dialog" aria-modal="true" aria-labelledby="thought-title" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={close} aria-label="Cerrar">×</button>
        <h2 id="thought-title" className="thought-title">{t.title}</h2>

        {!session ? (
          <div className="thought-invite">
            <p>Para publicar necesitas una cuenta. Es gratis y toma un minuto.</p>
            <div className="thought-actions">
              <Link href="/registro" className="btn" onClick={close}>Registrarme</Link>
              <Link href="/entrar" className="btn-outline" onClick={close}>Entrar</Link>
            </div>
          </div>
        ) : done ? (
          <p className="thought-done">{t.done}</p>
        ) : (
          <form onSubmit={submit}>
            <div className="thought-who">
              <Avatar name={anon && kind === "testimonio" ? null : name} url={anon && kind === "testimonio" ? null : profile?.avatar_url ?? null} size={40} />
              <span>{anon && kind === "testimonio" ? "Anónimo" : name ?? "Tú"}</span>
            </div>
            <textarea
              ref={area}
              value={text}
              onChange={(e) => setText(e.target.value)}
              maxLength={t.max}
              rows={5}
              placeholder={t.placeholder}
            />
            {t.note && <p className="thought-note">{t.note}</p>}
            <div className="composer-row">
              <EmojiPicker target={area} value={text} onChange={setText} maxLength={t.max} />
              {kind === "testimonio" && (
                <label className="check">
                  <input type="checkbox" checked={anon} onChange={(e) => setAnon(e.target.checked)} />
                  Publicar como anónimo
                </label>
              )}
              <span className="muted counter">{text.length}/{t.max}</span>
              <button className="btn" disabled={busy || !text.trim() || ofensivo}>
                {busy ? "Publicando…" : t.button}
              </button>
            </div>
            {ofensivo ? <p className="error">🚫 {AVISO_GROSERIAS}</p> : error && <p className="error">{error}</p>}
          </form>
        )}
      </div>
    </div>
  );
}
