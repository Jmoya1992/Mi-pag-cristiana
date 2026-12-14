"use client";
import { useCallback, useEffect, useState } from "react";
import Avatar from "@/components/Avatar";
import PostModal from "@/components/PostModal";
import { excerpt, timeAgo } from "@/lib/excerpt";
import { openThought, THOUGHT_POSTED_EVENT } from "@/lib/pensar";
import { supabase, type FeedPost } from "@/lib/supabase";
import { useSession } from "@/lib/useSession";

const PAGE = 24;
const REFRESH_MS = 20000;
const TONES = ["royal", "teal", "violet", "crimson", "indigo"];

/** Página solo de testimonios. */
export default function Testimonios() {
  const { session } = useSession();
  const [posts, setPosts] = useState<FeedPost[]>([]);
  const [open, setOpen] = useState<FeedPost | null>(null);
  const [loading, setLoading] = useState(true);
  const [hasMore, setHasMore] = useState(false);
  const [error, setError] = useState("");
  const [fresh, setFresh] = useState<Set<number>>(new Set());

  const query = () =>
    supabase.from("feed").select("*").eq("kind", "testimonio").order("created_at", { ascending: false }).limit(PAGE);

  const load = useCallback(async (before?: string) => {
    let q = query();
    if (before) q = q.lt("created_at", before);
    const { data, error } = await q;
    setLoading(false);
    if (error) return setError("No se pudieron cargar los testimonios.");
    setError("");
    const rows = (data ?? []) as FeedPost[];
    setPosts((prev) => (before ? [...prev, ...rows] : rows));
    setHasMore(rows.length === PAGE);
  }, []);

  const userId = session?.user.id;
  useEffect(() => {
    load();
  }, [load, userId]);

  const refresh = useCallback(async () => {
    const { data } = await query();
    if (!data) return;
    setPosts((prev) => {
      const known = new Set(prev.map((p) => p.id));
      const incoming = (data as FeedPost[]).filter((p) => !known.has(p.id));
      if (!incoming.length) return prev;
      setFresh(new Set(incoming.map((p) => p.id)));
      return [...incoming, ...prev].sort((a, b) => b.created_at.localeCompare(a.created_at));
    });
  }, []);

  useEffect(() => {
    const t = setInterval(() => !document.hidden && refresh(), REFRESH_MS);
    window.addEventListener(THOUGHT_POSTED_EVENT, refresh);
    return () => {
      clearInterval(t);
      window.removeEventListener(THOUGHT_POSTED_EVENT, refresh);
    };
  }, [refresh]);

  return (
    <>
      <section className="intro testi-intro">
        <span className="testi-kicker">✦ Lo que Dios ha hecho ✦</span>
        <h1>Testimonios</h1>
        <p>Historias reales de personas a las que Dios les cambió la vida.</p>
        <button className="btn testi-cta" onClick={() => openThought("testimonio")}>Cuenta tu testimonio</button>
      </section>

      {loading && <p className="soft center">Cargando…</p>}
      {error && <p className="error center">{error}</p>}
      {!loading && !error && posts.length === 0 && (
        <p className="soft center">Aún no hay testimonios. ¡Sé el primero en contar lo que Dios hizo en tu vida!</p>
      )}

      <div className="testi-grid">
        {posts.map((p, i) => {
          const name = p.is_anonymous ? "Anónimo" : p.author_name;
          return (
            <button
              key={p.id}
              className={`testi-card tone-${TONES[i % TONES.length]}${fresh.has(p.id) ? " new" : ""}`}
              onClick={() => setOpen(p)}
              aria-label={`Leer testimonio completo: ${excerpt(p.content, p.highlight)}`}
            >
              <span className="testi-quote" aria-hidden="true">“</span>
              <span className="testi-text">{excerpt(p.content, p.highlight)}</span>
              <span className="testi-meta">
                <Avatar name={p.is_anonymous ? null : name} url={p.author_avatar} size={32} />
                <span>
                  <strong>{name}</strong>
                  <small>{timeAgo(p.created_at)}</small>
                </span>
                <span className="testi-read">Leer →</span>
              </span>
            </button>
          );
        })}
      </div>

      {hasMore && (
        <button className="btn-outline more" onClick={() => load(posts[posts.length - 1].created_at)}>
          Ver más
        </button>
      )}

      {open && (
        <PostModal
          post={open}
          loggedIn={!!session}
          onClose={() => setOpen(null)}
          onDeleted={(id) => setPosts((prev) => prev.filter((x) => x.id !== id))}
        />
      )}
    </>
  );
}
