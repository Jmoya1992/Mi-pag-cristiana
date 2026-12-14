"use client";
import { useEffect, useRef, useState } from "react";
import EmojiPicker from "./EmojiPicker";
import { TOPICS, type Verse } from "@/lib/versiculos";
import { CHAT_NAME, findTopic, OPEN_CHAT_EVENT, QUICK_FEELINGS, shuffle } from "@/lib/vozDeDios";

type Msg =
  | { from: "user"; text: string }
  | { from: "bot"; intro: string; verses: Verse[]; topicKey: string; crisis?: boolean };

const PER_ANSWER = 3;

function VerseCard({ v }: { v: Verse }) {
  const [today, setToday] = useState(false);
  return (
    <div className="verse">
      <p className="verse-text">{today ? v.today : v.text}</p>
      <div className="verse-foot">
        <strong>{v.ref}</strong>
        <span className="muted">{today ? "· En palabras de hoy" : "· RVR1960"}</span>
        <button className="link" onClick={() => setToday(!today)}>
          {today ? "Ver texto bíblico" : "En palabras de hoy"}
        </button>
      </div>
    </div>
  );
}

export default function VozDeDios() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const shown = useRef<Record<string, number>>({});
  const order = useRef<Record<string, Verse[]>>({});
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const h = () => setOpen(true);
    window.addEventListener(OPEN_CHAT_EVENT, h);
    return () => window.removeEventListener(OPEN_CHAT_EVENT, h);
  }, []);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [msgs, open]);

  function answer(topicKey: string, userText: string | null) {
    const topic = TOPICS[topicKey];
    if (!order.current[topicKey]) order.current[topicKey] = shuffle(topic.verses);
    const start = shown.current[topicKey] ?? 0;
    const list = order.current[topicKey];
    const verses = Array.from({ length: Math.min(PER_ANSWER, list.length) }, (_, i) => list[(start + i) % list.length]);
    shown.current[topicKey] = (start + PER_ANSWER) % list.length;
    const bot: Msg = { from: "bot", intro: topic.intro, verses, topicKey, crisis: topicKey === "crisis" };
    setMsgs((m) => (userText ? [...m, { from: "user", text: userText }, bot] : [...m, bot]));
  }

  function send(e: React.FormEvent) {
    e.preventDefault();
    const text = input.trim();
    if (!text) return;
    setInput("");
    answer(findTopic(text).key, text);
  }

  const last = [...msgs].reverse().find((m) => m.from === "bot") as Extract<Msg, { from: "bot" }> | undefined;

  return (
    <>
      {!open && (
        <button className="voz-fab" onClick={() => setOpen(true)} aria-label={`Abrir ${CHAT_NAME}`}>
          <span className="voz-fab-icon" aria-hidden="true">✦</span>
          <span>{CHAT_NAME}</span>
        </button>
      )}

      {open && (
        <section className="voz" role="dialog" aria-label={CHAT_NAME}>
          <header className="voz-head">
            <div>
              <strong>Palabra para tu corazón</strong>
              <div className="voz-sub">Versículos de la Biblia según lo que vives</div>
            </div>
            <button className="modal-close" onClick={() => setOpen(false)} aria-label="Cerrar">×</button>
          </header>

          <div className="voz-body">
            <div className="bubble bot">
              <p className="voz-question">¿Cómo te sientes hoy?</p>
              <div className="chips">
                {QUICK_FEELINGS.map((f) => (
                  <button key={f.topic} className="chip" onClick={() => answer(f.topic, f.label)}>
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            {msgs.map((m, i) =>
              m.from === "user" ? (
                <div key={i} className="bubble user">{m.text}</div>
              ) : (
                <div key={i} className="bubble bot">
                  <p className={m.crisis ? "crisis" : "voz-intro"}>{m.intro}</p>
                  {m.crisis && (
                    <p className="crisis">
                      Si estás en peligro, llama ahora al número de emergencias de tu país o pide a alguien de confianza que te acompañe.
                      También puedes hablar con tu pastor o con un profesional de la salud.
                    </p>
                  )}
                  <p className="voz-says">Dios te dice en Su Palabra:</p>
                  {m.verses.map((v) => <VerseCard key={v.ref} v={v} />)}
                </div>
              )
            )}
            {last && (
              <button className="chip more-verses" onClick={() => answer(last.topicKey, null)}>
                Más versículos
              </button>
            )}
            <div ref={endRef} />
          </div>

          <form className="voz-input" onSubmit={send}>
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Escribe lo que estás viviendo…"
              maxLength={500}
              aria-label="Escribe lo que estás viviendo"
            />
            <EmojiPicker target={inputRef} value={input} onChange={setInput} maxLength={500} compact />
            <button className="btn" disabled={!input.trim()}>Enviar</button>
          </form>
          <p className="voz-legal">
            Las respuestas son versículos elegidos automáticamente según tus palabras; no reemplazan la oración, tu iglesia ni la ayuda profesional.
            Texto bíblico: Reina-Valera 1960™ © Sociedades Bíblicas en América Latina, 1960. Derechos renovados 1988, Sociedades Bíblicas Unidas. Utilizado con permiso.
          </p>
        </section>
      )}
    </>
  );
}
