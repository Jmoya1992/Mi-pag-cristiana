"use client";
import { useMemo, useState } from "react";
import { PEOPLE, VERSES, type Person, type VerseQ } from "@/lib/juegos";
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

function QuienSoy() {
  const [seed, setSeed] = useState(0);
  const qs: Person[] = useMemo(() => shuffle(PEOPLE).slice(0, ROUND), [seed]); // eslint-disable-line react-hooks/exhaustive-deps
  const [i, setI] = useState(0);
  const [clues, setClues] = useState(1);
  const [picked, setPicked] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const q = qs[i];
  const options = useMemo(() => (q ? shuffle([q.answer, ...q.wrong]) : []), [q]);

  if (!q) return <Final score={score} max={ROUND * 3} onAgain={() => { setSeed(seed + 1); setI(0); setScore(0); setClues(1); setPicked(null); }} />;

  function pick(o: string) {
    if (picked) return;
    setPicked(o);
    if (o === q.answer) setScore((s) => s + (4 - clues));
  }
  function next() {
    setI(i + 1);
    setClues(1);
    setPicked(null);
  }

  return (
    <div className="game-card">
      <div className="game-top"><span>Pregunta {i + 1} de {ROUND}</span><span>Puntos: {score}</span></div>
      <h2>¿Quién soy?</h2>
      <ol className="clues">
        {q.clues.slice(0, picked ? 3 : clues).map((c) => <li key={c}>{c}</li>)}
      </ol>
      {!picked && clues < 3 && (
        <button className="link" onClick={() => setClues(clues + 1)}>Ver otra pista (vale menos puntos)</button>
      )}
      <div className="options">
        {options.map((o) => (
          <button
            key={o}
            className={`option${picked ? (o === q.answer ? " right" : o === picked ? " wrong" : "") : ""}`}
            onClick={() => pick(o)}
          >
            {o}
          </button>
        ))}
      </div>
      {picked && (
        <div className="feedback">
          <p>{picked === q.answer ? `¡Correcto! +${4 - clues} puntos.` : `Era ${q.answer}.`} <span className="muted">Lee la historia en {q.ref}.</span></p>
          <button className="btn" onClick={next}>{i + 1 < ROUND ? "Siguiente" : "Ver resultado"}</button>
        </div>
      )}
    </div>
  );
}

function CompletaVersiculo() {
  const [seed, setSeed] = useState(0);
  const qs: VerseQ[] = useMemo(() => shuffle(VERSES).slice(0, ROUND), [seed]); // eslint-disable-line react-hooks/exhaustive-deps
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const q = qs[i];
  const options = useMemo(() => (q ? shuffle([q.answer, ...q.wrong]) : []), [q]);

  if (!q) return <Final score={score} max={ROUND} onAgain={() => { setSeed(seed + 1); setI(0); setScore(0); setPicked(null); }} />;

  function pick(o: string) {
    if (picked) return;
    setPicked(o);
    if (o === q.answer) setScore((s) => s + 1);
  }

  return (
    <div className="game-card">
      <div className="game-top"><span>Pregunta {i + 1} de {ROUND}</span><span>Puntos: {score}</span></div>
      <h2>Completa el versículo</h2>
      <p className="verse-blank">
        «{q.before}<span className={`blank${picked ? " filled" : ""}`}>{picked ? q.answer : "_____"}</span>{q.after}»
      </p>
      <p className="muted">{q.ref} · RV1909</p>
      <div className="options">
        {options.map((o) => (
          <button
            key={o}
            className={`option${picked ? (o === q.answer ? " right" : o === picked ? " wrong" : "") : ""}`}
            onClick={() => pick(o)}
          >
            {o}
          </button>
        ))}
      </div>
      {picked && (
        <div className="feedback">
          <p>{picked === q.answer ? "¡Correcto!" : `La palabra era «${q.answer}».`}</p>
          <button className="btn" onClick={() => { setI(i + 1); setPicked(null); }}>{i + 1 < ROUND ? "Siguiente" : "Ver resultado"}</button>
        </div>
      )}
    </div>
  );
}

export default function Juegos() {
  const [game, setGame] = useState<"personajes" | "versiculos">("personajes");
  return (
    <div className="games">
      <section className="intro">
        <h1>Juegos bíblicos</h1>
        <p>Aprende la Palabra jugando.</p>
      </section>
      <div className="tabs">
        <button className={`tab${game === "personajes" ? " active" : ""}`} onClick={() => setGame("personajes")}>Adivina el personaje</button>
        <button className={`tab${game === "versiculos" ? " active" : ""}`} onClick={() => setGame("versiculos")}>Completa el versículo</button>
      </div>
      {game === "personajes" ? <QuienSoy /> : <CompletaVersiculo />}
    </div>
  );
}
