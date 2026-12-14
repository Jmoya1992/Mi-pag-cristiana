"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import Avatar from "./Avatar";
import { moderationMessage } from "@/lib/moderation";
import { OPEN_THOUGHT_EVENT, THOUGHT_POSTED_EVENT } from "@/lib/pensar";
import { supabase } from "@/lib/supabase";
import { useSession } from "@/lib/useSession";

const MAX = 500;

/** Cuadro rápido "¿Qué estás pensando?" que publica el pensamiento como una nube. */
export default function ThoughtModal() {
  const { session, profile } = useSession();
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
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
    const onOpen = () => setOpen(true);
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
    setBusy(true);
    setError("");
    const { error } = await supabase.from("posts").insert({ content, kind: "pensamiento", is_anonymous: anon });
    setBusy(false);
    if (error) return setError(moderationMessage(error) ?? "No se pudo publicar. Intenta de nuevo.");
    setText("");
    setAnon(false);
    setDone(true);
    window.dispatchEvent(new Event(THOUGHT_POSTED_EVENT));
    if (pathname !== "/") router.push("/");
    setTimeout(close, 1600);
  }

  if (!open) return null;
  const name = profile?.display_name ?? null;

  return (
    <div className="overlay" onClick={close}>
      <div className="modal thought" role="dialog" aria-modal="true" aria-labelledby="thought-title" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={close} aria-label="Cerrar">×</button>
        <h2 id="thought-title" className="thought-title">¿Qué estás pensando?</h2>

        {!session ? (
          <div className="thought-invite">
            <p>Para publicar tu pensamiento en una nube necesitas una cuenta. Es gratis y toma un minuto.</p>
            <div className="thought-actions">
              <Link href="/registro" className="btn" onClick={close}>Registrarme</Link>
              <Link href="/entrar" className="btn-outline" onClick={close}>Entrar</Link>
            </div>
          </div>
        ) : done ? (
          <p className="thought-done">☁️ ¡Listo! Tu pensamiento ya está en una nube en la página principal.</p>
        ) : (
          <form onSubmit={submit}>
            <div className="thought-who">
              <Avatar name={anon ? null : name} url={anon ? null : profile?.avatar_url ?? null} size={40} />
              <span>{anon ? "Anónimo" : name ?? "Tú"}</span>
            </div>
            <textarea
              ref={area}
              value={text}
              onChange={(e) => setText(e.target.value)}
              maxLength={MAX}
              rows={5}
              placeholder="Escribe lo que Dios pone en tu corazón en este momento…"
            />
            <div className="composer-row">
              <label className="check">
                <input type="checkbox" checked={anon} onChange={(e) => setAnon(e.target.checked)} />
                Publicar como anónimo
              </label>
              <span className="muted counter">{text.length}/{MAX}</span>
              <button className="btn" disabled={busy || !text.trim()}>
                {busy ? "Publicando…" : "Publicar en una nube"}
              </button>
            </div>
            {error && <p className="error">{error}</p>}
          </form>
        )}
      </div>
    </div>
  );
}
