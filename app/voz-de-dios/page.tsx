"use client";
import { useEffect, useState } from "react";
import { BOOKS } from "@/lib/libros";

const KEY = "biblia-ultima-lectura";
const cache = new Map<number, string[][]>();

export default function VozDeDiosPage() {
  const [book, setBook] = useState(43);
  const [chapter, setChapter] = useState(1);
  const [verses, setVerses] = useState<string[] | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) ?? "null");
      if (saved?.book && saved?.chapter) {
        setBook(saved.book);
        setChapter(saved.chapter);
      }
    } catch {
      /* sin lectura guardada */
    }
  }, []);

  useEffect(() => {
    let alive = true;
    setVerses(null);
    setError("");
    (async () => {
      try {
        if (!cache.has(book)) {
          const res = await fetch(`/biblia/rv1909/${book}.json`);
          if (!res.ok) throw new Error();
          cache.set(book, await res.json());
        }
        if (!alive) return;
        setVerses(cache.get(book)![chapter - 1] ?? []);
        localStorage.setItem(KEY, JSON.stringify({ book, chapter }));
        window.scrollTo({ top: 0, behavior: "smooth" });
      } catch {
        if (alive) setError("No se pudo cargar este capítulo.");
      }
    })();
    return () => {
      alive = false;
    };
  }, [book, chapter]);

  const info = BOOKS[book - 1];

  function go(delta: number) {
    const c = chapter + delta;
    if (c >= 1 && c <= info.chapters) return setChapter(c);
    const nb = book + delta;
    if (nb < 1 || nb > 66) return;
    setBook(nb);
    setChapter(delta > 0 ? 1 : BOOKS[nb - 1].chapters);
  }

  return (
    <div className="bible">
      <section className="intro">
        <h1>La voz de Dios</h1>
        <p>La Biblia completa · Reina-Valera 1909</p>
      </section>

      <div className="bible-controls">
        <select
          value={book}
          onChange={(e) => { setBook(Number(e.target.value)); setChapter(1); }}
          aria-label="Libro"
        >
          <optgroup label="Antiguo Testamento">
            {BOOKS.slice(0, 39).map((b) => <option key={b.n} value={b.n}>{b.name}</option>)}
          </optgroup>
          <optgroup label="Nuevo Testamento">
            {BOOKS.slice(39).map((b) => <option key={b.n} value={b.n}>{b.name}</option>)}
          </optgroup>
        </select>
        <select value={chapter} onChange={(e) => setChapter(Number(e.target.value))} aria-label="Capítulo">
          {Array.from({ length: info.chapters }, (_, i) => (
            <option key={i} value={i + 1}>Capítulo {i + 1}</option>
          ))}
        </select>
      </div>

      <article className="bible-page">
        <h2>{info.name} {chapter}</h2>
        {error && <p className="error">{error}</p>}
        {!verses && !error && <p className="muted">Cargando…</p>}
        {verses && (
          <p className="bible-text">
            {verses.map((v, i) => (
              <span key={i}><sup>{i + 1}</sup>{v} </span>
            ))}
          </p>
        )}
        <div className="bible-nav">
          <button className="btn-outline" onClick={() => go(-1)} disabled={book === 1 && chapter === 1}>← Anterior</button>
          <button className="btn-outline" onClick={() => go(1)} disabled={book === 66 && chapter === info.chapters}>Siguiente →</button>
        </div>
      </article>
      <p className="legal center">
        Texto: Reina-Valera 1909, de dominio público, con su ortografía original (por ejemplo, «á» en lugar de «a»).
      </p>
    </div>
  );
}
