import { TOPICS, type Topic } from "./versiculos";

/** Nombre del chat en el menú y en el botón flotante. */
export const CHAT_NAME = "¿Cuál es tu necesidad?";

export const OPEN_CHAT_EVENT = "abrir-voz-de-dios";
export const openChat = () => window.dispatchEvent(new Event(OPEN_CHAT_EVENT));

export const QUICK_FEELINGS: { label: string; topic: string }[] = [
  { label: "Ansioso", topic: "ansiedad" },
  { label: "Triste", topic: "tristeza" },
  { label: "Con miedo", topic: "miedo" },
  { label: "Solo", topic: "soledad" },
  { label: "Cansado", topic: "cansancio" },
  { label: "Enfermo", topic: "enfermedad" },
  { label: "Confundido", topic: "decisiones" },
  { label: "Agradecido", topic: "gratitud" },
];

function normalize(t: string) {
  return " " + t.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/\s+/g, " ") + " ";
}

/** Elige el tema que mejor coincide con lo que la persona escribió. */
export function findTopic(text: string): { key: string; topic: Topic } {
  const n = normalize(text);
  if (TOPICS.crisis.keywords.some((k) => n.includes(k))) return { key: "crisis", topic: TOPICS.crisis };
  let best = "esperanza";
  let bestScore = 0;
  for (const [key, topic] of Object.entries(TOPICS)) {
    if (key === "crisis") continue;
    const score = topic.keywords.filter((k) => n.includes(k)).length;
    if (score > bestScore) {
      best = key;
      bestScore = score;
    }
  }
  return { key: best, topic: TOPICS[best] };
}

export function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
