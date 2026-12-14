"use client";
import { useEffect, useState } from "react";
import Avatar from "./Avatar";
import { timeAgo } from "@/lib/excerpt";
import { supabase, KIND_LABEL, type FeedPost } from "@/lib/supabase";

type Props = {
  post: FeedPost;
  loggedIn: boolean;
  onClose: () => void;
  onDeleted: (id: number) => void;
};

export default function PostModal({ post, loggedIn, onClose, onDeleted }: Props) {
  const [reported, setReported] = useState(false);
  const name = post.is_anonymous ? "Anónimo" : post.author_name;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  async function report() {
    if (!confirm("¿Reportar esta publicación como inapropiada?")) return;
    const { error } = await supabase.from("reports").insert({ post_id: post.id });
    if (error && error.code !== "23505") return alert("No se pudo reportar. Intenta de nuevo.");
    setReported(true);
  }

  async function remove() {
    if (!confirm("¿Borrar tu publicación? No se puede deshacer.")) return;
    const { error } = await supabase.from("posts").delete().eq("id", post.id);
    if (error) return alert("No se pudo borrar. Intenta de nuevo.");
    onDeleted(post.id);
    onClose();
  }

  return (
    <div className="overlay" onClick={onClose}>
      <article className="modal" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Cerrar">×</button>
        <header className="modal-head">
          <Avatar name={post.is_anonymous ? null : name} url={post.author_avatar} size={48} />
          <div>
            <strong>{name}</strong>
            <div className="muted small">{KIND_LABEL[post.kind]} · {timeAgo(post.created_at)}</div>
          </div>
        </header>
        {post.highlight && <p className="modal-highlight">“{post.highlight}”</p>}
        <p className="modal-text">{post.content}</p>
        {loggedIn && (
          <footer className="modal-actions">
            {post.is_mine ? (
              <button className="link" onClick={remove}>Borrar mi publicación</button>
            ) : reported ? (
              <span className="muted small">Reportado. Gracias por cuidar la comunidad.</span>
            ) : (
              <button className="link" onClick={report}>Reportar</button>
            )}
          </footer>
        )}
      </article>
    </div>
  );
}
