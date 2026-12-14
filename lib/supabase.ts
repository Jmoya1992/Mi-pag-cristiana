import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
// Acepta el nombre antiguo (anon) y los nuevos (publishable) que muestra Supabase
const key =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ??
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY ??
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

if (!url || !key) {
  throw new Error(
    "Faltan NEXT_PUBLIC_SUPABASE_URL y la clave pública (NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY, NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY o NEXT_PUBLIC_SUPABASE_ANON_KEY). Revisa el archivo .env.local (ver README)."
  );
}

export const supabase = createClient(url, key);

export type Kind = "pensamiento" | "testimonio" | "experiencia";

export const KIND_LABEL: Record<Kind, string> = {
  pensamiento: "Pensamiento",
  testimonio: "Testimonio",
  experiencia: "Experiencia con Dios",
};

export type FeedPost = {
  id: number;
  kind: Kind;
  content: string;
  is_anonymous: boolean;
  created_at: string;
  author_name: string | null;
  author_avatar: string | null;
  is_mine: boolean;
  highlight: string | null;
};

export type Profile = {
  id: string;
  display_name: string;
  avatar_url: string | null;
};

const MAX_BYTES = 2 * 1024 * 1024;
const TYPES = ["image/jpeg", "image/png", "image/webp"];

export function validateAvatar(file: File): string | null {
  if (!TYPES.includes(file.type)) return "La foto debe ser JPG, PNG o WEBP.";
  if (file.size > MAX_BYTES) return "La foto no debe pesar más de 2 MB.";
  return null;
}

export async function uploadAvatar(userId: string, file: File): Promise<string> {
  const ext = file.type.split("/")[1];
  const path = `${userId}/${Date.now()}.${ext}`;
  const { error } = await supabase.storage
    .from("avatars")
    .upload(path, file, { contentType: file.type });
  if (error) throw error;
  const url = supabase.storage.from("avatars").getPublicUrl(path).data.publicUrl;
  const { error: e2 } = await supabase
    .from("profiles")
    .update({ avatar_url: url })
    .eq("id", userId);
  if (e2) throw e2;
  return url;
}
