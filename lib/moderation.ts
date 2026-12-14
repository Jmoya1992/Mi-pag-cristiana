"use client";
import { supabase } from "./supabase";

/** Revisa en la base de datos si un texto contiene insultos o groserías. */
export async function isOffensive(text: string): Promise<boolean> {
  const { data, error } = await supabase.rpc("es_ofensivo", { t: text });
  if (error) throw error;
  return data === true;
}

/** Traduce los errores de moderación de la base de datos a un mensaje claro. */
export function moderationMessage(err: { message?: string } | null): string | null {
  if (!err?.message) return null;
  if (err.message.includes("contenido_ofensivo"))
    return "Tu mensaje contiene palabras ofensivas y no se publicó. Por favor, escríbelo con respeto.";
  if (err.message.includes("nombre_ofensivo"))
    return "Ese nombre contiene palabras no permitidas.";
  return null;
}

type Classifier = { classify: (img: HTMLImageElement) => Promise<{ className: string; probability: number }[]> };
let modelPromise: Promise<Classifier> | null = null;

function loadModel(): Promise<Classifier> {
  if (!modelPromise) {
    modelPromise = (async () => {
      await import("@tensorflow/tfjs");
      const { load } = await import("nsfwjs/core");
      const { MobileNetV2Model } = await import("nsfwjs/models/mobilenet_v2");
      return (await load("MobileNetV2", { modelDefinitions: [MobileNetV2Model] })) as unknown as Classifier;
    })();
    modelPromise.catch(() => (modelPromise = null));
  }
  return modelPromise;
}

/**
 * Analiza la foto en el navegador antes de subirla.
 * Devuelve un mensaje si la foto parece obscena, o null si está bien.
 */
export async function checkImage(file: File): Promise<string | null> {
  const model = await loadModel();
  const url = URL.createObjectURL(file);
  try {
    const img = new Image();
    img.src = url;
    await img.decode();
    const preds = await model.classify(img);
    const p = Object.fromEntries(preds.map((x) => [x.className, x.probability]));
    const explicit = (p.Porn ?? 0) + (p.Hentai ?? 0);
    if (explicit >= 0.4 || (p.Sexy ?? 0) >= 0.8) {
      return "Esta foto no está permitida. Elige una imagen respetuosa.";
    }
    return null;
  } finally {
    URL.revokeObjectURL(url);
  }
}
