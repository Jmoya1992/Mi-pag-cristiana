"use client";
import { useMemo, useState, type ReactNode } from "react";
import { PEOPLE, QUOTES, VERSES } from "@/lib/juegos";
import { shuffle } from "@/lib/vozDeDios";

const ROUND = 10;

function Final({ score, max, onAgain }: { score: number; max: number; onAgain: () => void }) {
  const pct = score / max;
  const msg = pct >= 0.8 ? "¡Excelente! Conoces muy bien la Palabra." : pct >= 0.5 ? "¡Muy bien! Sigue leyendo la Biblia." : "¡Buen intento! Cada día se aprende algo nuevo.";
  return (
    <div className="game-card center">
      <h2>Puntaje: {score} de {max}</h2>
      <p>{msg}</p>
      <button className="btn" onClick={onAgain}>Jugar otra vez</button>
    </div>
  );
}

type Item = { key: string; prompt: (answered: boolean) => ReactNode; answer: string; options: string[]; note: string };

/** Preguntas de opción múltiple: 10 por ronda, 1 punto cada una. */
function Quiz({ title, make }: { title: string; make: () => Item[] }) {
  const [seed, setSeed] = useState(0);
  const items = useMemo(() => shuffle(make()).slice(0, ROUND), [seed]); // eslint-disable-line react-hooks/exhaustive-deps
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const q = items[i];
  const options = useMemo(() => (q ? shuffle(q.options) : []), [q]);
  if (!q) return <Final score={score} max={items.length} onAgain={() => { setSeed(seed + 1); setI(0); setScore(0); setPicked(null); }} />;
  return (
    <div className="game-card">
      <div className="game-top"><span>Pregunta {i + 1} de {items.length}</span><span>Puntos: {score}</span></div>
      <h2>{title}</h2>
      {q.prompt(!!picked)}
      <div className="options">
        {options.map((o) => (
          <button
            key={o}
            className={`option${picked ? (o === q.answer ? " right" : o === picked ? " wrong" : "") : ""}`}
            onClick={() => { if (picked) return; setPicked(o); if (o === q.answer) setScore((s) => s + 1); }}
          >
            {o}
          </button>
        ))}
      </div>
      {picked && (
        <div className="feedback">
          <p>{picked === q.answer ? "¡Correcto!" : `La respuesta era: ${q.answer}.`} <span className="muted">{q.note}</span></p>
          <button className="btn" onClick={() => { setI(i + 1); setPicked(null); }}>{i + 1 < items.length ? "Siguiente" : "Ver resultado"}</button>
        </div>
      )}
    </div>
  );
}

export function AdivinaPersonaje() {
  const [seed, setSeed] = useState(0);
  const qs = useMemo(() => shuffle(PEOPLE).slice(0, ROUND), [seed]); // eslint-disable-line react-hooks/exhaustive-deps
  const [i, setI] = useState(0);
  const [clues, setClues] = useState(1);
  const [picked, setPicked] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const q = qs[i];
  const options = useMemo(() => (q ? shuffle([q.answer, ...q.wrong]) : []), [q]);
  if (!q) return <Final score={score} max={ROUND * 3} onAgain={() => { setSeed(seed + 1); setI(0); setScore(0); setClues(1); setPicked(null); }} />;
  return (
    <div className="game-card">
      <div className="game-top"><span>Pregunta {i + 1} de {ROUND}</span><span>Puntos: {score}</span></div>
      <h2>¿Quién soy?</h2>
      <ol className="clues">{q.clues.slice(0, picked ? 3 : clues).map((c) => <li key={c}>{c}</li>)}</ol>
      {!picked && clues < 3 && <button className="link" onClick={() => setClues(clues + 1)}>Ver otra pista (vale menos puntos)</button>}
      <div className="options">
        {options.map((o) => (
          <button
            key={o}
            className={`option${picked ? (o === q.answer ? " right" : o === picked ? " wrong" : "") : ""}`}
            onClick={() => { if (picked) return; setPicked(o); if (o === q.answer) setScore((s) => s + (4 - clues)); }}
          >
            {o}
          </button>
        ))}
      </div>
      {picked && (
        <div className="feedback">
          <p>{picked === q.answer ? `¡Correcto! +${4 - clues} puntos.` : `Era ${q.answer}.`} <span className="muted">Lee la historia en {q.ref}.</span></p>
          <button className="btn" onClick={() => { setI(i + 1); setClues(1); setPicked(null); }}>{i + 1 < ROUND ? "Siguiente" : "Ver resultado"}</button>
        </div>
      )}
    </div>
  );
}

export function CompletaVersiculo() {
  return (
    <Quiz
      title="Completa el versículo"
      make={() => VERSES.map((v) => ({
        key: v.ref,
        answer: v.answer,
        options: [v.answer, ...v.wrong],
        note: `${v.ref} · RV1909`,
        prompt: (answered) => (
          <p className="verse-blank">
            «{v.before}<span className={`blank${answered ? " filled" : ""}`}>{answered ? v.answer : "_____"}</span>{v.after}»
          </p>
        ),
      }))}
    />
  );
}

export function AdivinaVersiculo() {
  return (
    <Quiz
      title="¿Dónde está este versículo?"
      make={() => VERSES.map((v) => ({
        key: v.ref,
        answer: v.ref,
        options: [v.ref, ...shuffle(VERSES.filter((x) => x.ref !== v.ref)).slice(0, 3).map((x) => x.ref)],
        note: "Reina-Valera 1909",
        prompt: () => <p className="verse-blank">«{v.before}{v.answer}{v.after}»</p>,
      }))}
    />
  );
}

export function IdentificaPersonaje() {
  return (
    <Quiz
      title="¿Quién dijo esta frase?"
      make={() => QUOTES.map((q) => ({
        key: q.ref,
        answer: q.answer,
        options: [q.answer, ...q.wrong],
        note: `${q.ref} · RV1909`,
        prompt: () => <p className="verse-blank">«{q.quote}»</p>,
      }))}
    />
  );
}
