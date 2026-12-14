"use client";
import { useRef, useState } from "react";
import EmojiPicker from "./EmojiPicker";
import { AVISO_GROSERIAS, tieneGroserias } from "@/lib/groserias";
import { moderationMessage } from "@/lib/moderation";
import { supabase, KIND_LABEL, type Kind } from "@/lib/supabase";

const MAX = 2000;
const MAX_HL = 160;

export default function NewPost({ onPosted }: { onPosted: () => void }) {
  const [content, setContent] = useState("");
  const [highlight, setHighlight] = useState("");
  const [kind, setKind] = useState<Kind>("pensamiento");
  const [anon, setAnon] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const area = useRef<HTMLTextAreaElement>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const text = content.trim();
    if (!text) return;
    if (tieneGroserias(text, highlight)) return setError(AVISO_GROSERIAS);
    setBusy(true);
    setError("");
    const { error } = await supabase.from("posts").insert({
      content: text,
      highlight: highlight.trim() || null,
      kind,
      is_anonymous: kind === "testimonio" && anon,
    });
    setBusy(false);
    if (error) return setError(moderationMessage(error) ?? "No se pudo publicar. Intenta de nuevo.");
    setContent("");
    setHighlight("");
    setAnon(false);
    onPosted();
  }

  const ofensivo = tieneGroserias(content, highlight);

  return (
    <form className="composer" id="compartir" onSubmit={submit}>
      <textarea
        ref={area}
        value={content}
        onChange={(e) => setContent(e.target.value)}
        maxLength={MAX}
        rows={4}
        placeholder="Comparte un pensamiento, un testimonio o tu experiencia con Dios…"
      />
      <input
        className="highlight-input"
        value={highlight}
        onChange={(e) => setHighlight(e.target.value)}
        maxLength={MAX_HL}
        placeholder="Frase para la nube (opcional): la parte más importante de tu mensaje"
      />
      {kind === "pensamiento" && (
        <p className="thought-note">☁️ Tu pensamiento flotará en el cielo de Refugio de Vida durante 24 horas, para que otros lo lean y se animen contigo. Después se guardará con cariño, pero ya no se verá en la página principal.</p>
      )}
      <div className="composer-row">
        <EmojiPicker target={area} value={content} onChange={setContent} maxLength={MAX} />
        <select value={kind} onChange={(e) => setKind(e.target.value as Kind)}>
          {(Object.keys(KIND_LABEL) as Kind[]).map((k) => (
            <option key={k} value={k}>{KIND_LABEL[k]}</option>
          ))}
        </select>
        {kind === "testimonio" && (
          <label className="check">
            <input type="checkbox" checked={anon} onChange={(e) => setAnon(e.target.checked)} />
            Publicar como anónimo
          </label>
        )}
        <span className="muted counter">{content.length}/{MAX}</span>
        <button className="btn" disabled={busy || !content.trim() || ofensivo}>
          {busy ? "Publicando…" : "Publicar"}
        </button>
      </div>
      {ofensivo ? <p className="error">🚫 {AVISO_GROSERIAS}</p> : error && <p className="error">{error}</p>}
    </form>
  );
}
