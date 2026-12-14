"use client";
import { useState } from "react";
import Avatar from "./Avatar";
import { supabase, KIND_LABEL, type FeedPost } from "@/lib/supabase";

function timeAgo(iso: string) {
  const s = Math.floor((Date.now() - new Date(iso).getTime()) / 1000);
  if (s < 60) return "hace un momento";
  const m = Math.floor(s / 60);
  if (m < 60) return `hace ${m} min`;
  const h = Math.floor(m / 60);
  if (h < 24) return `hace ${h} h`;
  const d = Math.floor(h / 24);
  if (d < 30) return `hace ${d} ${d === 1 ? "día" : "días"}`;
  return new Date(iso).toLocaleDateString("es");
}

type Props = { post: FeedPost; loggedIn: boolean; onDeleted: (id: number) => void };

export default function PostCard({ post, loggedIn, onDeleted }: Props) {
  const [reported, setReported] = useState(false);
  const name = post.is_anonymous ? "Anónimo" : post.author_name;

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
  }

  return (
    <article className="post">
      <Avatar name={post.is_anonymous ? null : name} url={post.author_avatar} />
      <div className="post-body">
        <div className="post-meta">
          <strong>{name}</strong>
          <span className="tag">{KIND_LABEL[post.kind]}</span>
          <span className="muted">{timeAgo(post.created_at)}</span>
        </div>
        <p className="post-text">{post.content}</p>
        {loggedIn && (
          <div className="post-actions">
            {post.is_mine ? (
              <button className="link" onClick={remove}>Borrar</button>
            ) : reported ? (
              <span className="muted">Reportado. Gracias.</span>
            ) : (
              <button className="link" onClick={report}>Reportar</button>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
