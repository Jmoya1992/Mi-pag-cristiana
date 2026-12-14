"use client";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import Cloud from "@/components/Cloud";
import DailyMessage from "@/components/DailyMessage";
import NewPost from "@/components/NewPost";
import PostModal from "@/components/PostModal";
import { supabase, type FeedPost } from "@/lib/supabase";
import { useSession } from "@/lib/useSession";
import { THOUGHT_POSTED_EVENT } from "@/lib/pensar";

const PAGE = 24;
const REFRESH_MS = 20000;
const DAY_MS = 24 * 60 * 60 * 1000;

/** Los pensamientos se ven en la página principal solo 24 horas (no se borran). */
function feedQuery() {
  const since = new Date(Date.now() - DAY_MS).toISOString();
  return supabase
    .from("feed")
    .select("*")
    .or(`kind.neq.pensamiento,created_at.gte.${since}`)
    .order("created_at", { ascending: false })
    .limit(PAGE);
}
const isVisible = (p: FeedPost) => p.kind !== "pensamiento" || Date.now() - Date.parse(p.created_at) < DAY_MS;

export default function Home() {
  const { session } = useSession();
  const [posts, setPosts] = useState<FeedPost[]>([]);
  const [open, setOpen] = useState<FeedPost | null>(null);
  const [loading, setLoading] = useState(true);
  const [hasMore, setHasMore] = useState(false);
  const [error, setError] = useState("");
  const [fresh, setFresh] = useState<Set<number>>(new Set());

  const load = useCallback(async (before?: string) => {
    let q = feedQuery();
    if (before) q = q.lt("created_at", before);
    const { data, error } = await q;
    setLoading(false);
    if (error) return setError("No se pudieron cargar las publicaciones.");
    setError("");
    const rows = (data ?? []) as FeedPost[];
    setPosts((prev) => (before ? [...prev, ...rows] : rows));
    setHasMore(rows.length === PAGE);
  }, []);

  // Recargar al entrar o salir, para mostrar "Borrar" en las publicaciones propias
  const userId = session?.user.id;
  useEffect(() => {
    load();
  }, [load, userId]);

  // Trae las publicaciones nuevas y las coloca primero, con una animación de llegada
  const refresh = useCallback(async () => {
    const { data } = await feedQuery();
    if (!data) return;
    setPosts((all) => {
      const prev = all.filter(isVisible); // quita los pensamientos que ya cumplieron 24 horas
      const known = new Set(prev.map((p) => p.id));
      const incoming = (data as FeedPost[]).filter((p) => !known.has(p.id));
      if (!incoming.length) return prev.length === all.length ? all : prev;
      setFresh(new Set(incoming.map((p) => p.id)));
      return [...incoming, ...prev].sort((a, b) => b.created_at.localeCompare(a.created_at));
    });
  }, []);

  // Cada 20 segundos, y al instante cuando alguien publica desde "¿Qué estás pensando?"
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
      <DailyMessage />

      <section className="intro">
        <h1>Pensamientos de fe</h1>
        <p>Testimonios y experiencias con Dios, compartidos por la comunidad.</p>
      </section>

      {session ? (
        <NewPost onPosted={() => load()} />
      ) : (
        <div className="invite">
          <Link href="/registro">Regístrate</Link> o <Link href="/entrar">entra</Link> para compartir tu testimonio.
        </div>
      )}

      {loading && <p className="soft center">Cargando…</p>}
      {error && <p className="error center">{error}</p>}
      {!loading && !error && posts.length === 0 && (
        <p className="soft center">Aún no hay publicaciones. Sé el primero en compartir.</p>
      )}

      <div className="sky-grid">
        {posts.map((p, i) => (
          <Cloud key={p.id} post={p} index={i} isNew={fresh.has(p.id)} onOpen={setOpen} />
        ))}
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
