"use client";
import { useState } from "react";
import { supabase, KIND_LABEL, type Kind } from "@/lib/supabase";

const MAX = 2000;

export default function NewPost({ onPosted }: { onPosted: () => void }) {
  const [content, setContent] = useState("");
  const [kind, setKind] = useState<Kind>("pensamiento");
  const [anon, setAnon] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const text = content.trim();
    if (!text) return;
    setBusy(true);
    setError("");
    const { error } = await supabase
      .from("posts")
      .insert({ content: text, kind, is_anonymous: anon });
    setBusy(false);
    if (error) return setError("No se pudo publicar. Intenta de nuevo.");
    setContent("");
    setAnon(false);
    onPosted();
  }

  return (
    <form className="composer" onSubmit={submit}>
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        maxLength={MAX}
        rows={4}
        placeholder="Comparte un pensamiento, un testimonio o tu experiencia con Dios…"
      />
      <div className="composer-row">
        <select value={kind} onChange={(e) => setKind(e.target.value as Kind)}>
          {(Object.keys(KIND_LABEL) as Kind[]).map((k) => (
            <option key={k} value={k}>{KIND_LABEL[k]}</option>
          ))}
        </select>
        <label className="check">
          <input type="checkbox" checked={anon} onChange={(e) => setAnon(e.target.checked)} />
          Publicar como anónimo
        </label>
        <span className="muted counter">{content.length}/{MAX}</span>
        <button className="btn" disabled={busy || !content.trim()}>
          {busy ? "Publicando…" : "Publicar"}
        </button>
      </div>
      {error && <p className="error">{error}</p>}
    </form>
  );
}
