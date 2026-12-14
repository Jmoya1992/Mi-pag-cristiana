"""Genera lib/groserias.ts con la misma lista de palabras que supabase/schema.sql (sección 6).
Uso: python3 scripts/moderacion/gen.py"""
import json, re

s = open("supabase/schema.sql").read()
block = s[s.index("insert into public.banned_words (word, prefix) values"):s.index("on conflict (word) do nothing;")]
pairs = re.findall(r"\('([^']+)', (true|false)\)", block)
exact = sorted({w for w, p in pairs if p == "false"})
prefix = sorted({w for w, p in pairs if p == "true"})

ts = """/**
 * Revisión de groserías en el navegador, mientras la persona escribe.
 * Archivo generado por scripts/moderacion/gen.py desde supabase/schema.sql (sección 6).
 * La base de datos es la que de verdad impide guardar el mensaje; esto avisa antes.
 */
const EXACT: string[] = %s;
const PREFIX: string[] = %s;

const LEET: Record<string, string> = { "0": "o", "1": "i", "3": "e", "4": "a", "5": "s", "@": "a", "$": "s" };

/** Igual que public.normalize_text: minúsculas, sin tildes, números y símbolos a letras, sin letras repetidas. */
export function normalizeText(t: string) {
  return t
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\\u0300-\\u036f]/g, "")
    .replace(/[013457@$]/g, (c) => LEET[c] ?? c)
    .replace(/(.)\\1+/g, "$1");
}

/** Junta letras sueltas separadas por espacios o signos: "p u t a", "p.u.t.a" -> "puta". */
function juntarLetras(t: string) {
  return t.replace(/(^|[^a-z0-9])((?:[a-z][\\s.\\-_*·]+){2,}[a-z])(?![a-z0-9])/g, (_, pre, run) => pre + run.replace(/[^a-z]/g, ""));
}

const esc = (w: string) => normalizeText(w).replace(/[.*+?^${}()|[\\]\\\\]/g, "\\\\$&");
const RE = new RegExp(
  `(?:^|[^a-z0-9])(?:(?:${EXACT.map(esc).join("|")})(?![a-z0-9])|(?:${PREFIX.map(esc).join("|")}))`,
);

/** true si alguno de los textos tiene una palabra ofensiva de la lista. */
export function tieneGroserias(...textos: (string | null | undefined)[]) {
  return textos.some((t) => {
    if (!t) return false;
    const n = normalizeText(t);
    return RE.test(n) || RE.test(juntarLetras(n));
  });
}

export const AVISO_GROSERIAS = "Tu mensaje tiene palabras ofensivas. Por favor, escríbelo con respeto para poder publicarlo.";
""" % (json.dumps(exact, ensure_ascii=False), json.dumps(prefix, ensure_ascii=False))
open("lib/groserias.ts", "w").write(ts)
print(len(exact), "exactas,", len(prefix), "raíces")
