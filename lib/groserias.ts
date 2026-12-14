/**
 * Revisión de groserías en el navegador, mientras la persona escribe.
 * Archivo generado por scripts/moderacion/gen.py desde supabase/schema.sql (sección 6).
 * La base de datos es la que de verdad impide guardar el mensaje; esto avisa antes.
 */
const EXACT: string[] = ["alv", "babosa", "baboso", "boluda", "boludo", "cagon", "carajo", "chinga", "chingar", "chingas", "chingate", "chingues", "chucha", "cock", "cojon", "cojones", "coño", "csm", "ctm", "culiado", "culiao", "culiar", "culo", "culos", "dick", "dicks", "follando", "follar", "guevon", "guey", "hdp", "hpta", "huevon", "huevona", "joder", "jodete", "joto", "jotos", "lameculos", "mamada", "mamadas", "mamon", "mamona", "marica", "maricas", "maricon", "maricona", "mariconazo", "maricones", "mmv", "mrd", "mrda", "ojete", "pajera", "pajero", "perra", "perras", "pija", "pinche", "pinches", "pinga", "ptm", "pussy", "puta", "putada", "putamadre", "putas", "putazo", "puteria", "putero", "putisima", "putita", "puto", "puton", "putona", "putos", "slut", "sluts", "sorete", "stfu", "subnormal", "tetona", "tetonas", "verga", "vergas", "weon", "weona", "wevon", "wey", "whore", "whores", "wtf", "xxx", "zorra", "zorras", "zorron"];
const PREFIX: string[] = ["anda a la mierd", "asshole", "bitch", "cabron", "cagad", "caraverg", "carech", "caremonda", "careverg", "cavron", "chinga tu", "chingad", "chuchasu", "chuchatu", "chuchetu", "chupapij", "chupaping", "chupaverg", "cojud", "comeverg", "concha de tu", "concha tu", "conchatu", "conchesu", "conchetu", "culer", "cunt", "desgraciad", "estupid", "fagg", "fuck", "gilipoll", "gonorre", "hijaeput", "hijodeput", "hijoeput", "hijuemadr", "hijueput", "idiota", "imbecil", "imbesil", "inbecil", "jodid", "malcriad", "malnacid", "malparid", "mamaguev", "mamahuev", "mamaverg", "mequetref", "mierd", "mongolic", "motherf", "nigg", "pelotud", "pendej", "porn", "punet", "putamadr", "putodefens", "shit", "tarad", "triplehijueput", "tu puta", "vergaz", "vergot", "vete a la mierd"];

const LEET: Record<string, string> = { "0": "o", "1": "i", "3": "e", "4": "a", "5": "s", "@": "a", "$": "s" };

/** Igual que public.normalize_text: minúsculas, sin tildes, números y símbolos a letras, sin letras repetidas. */
export function normalizeText(t: string) {
  return t
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[013457@$]/g, (c) => LEET[c] ?? c)
    .replace(/(.)\1+/g, "$1");
}

/** Junta letras sueltas separadas por espacios o signos: "p u t a", "p.u.t.a" -> "puta". */
function juntarLetras(t: string) {
  return t.replace(/(^|[^a-z0-9])((?:[a-z][\s.\-_*·]+){2,}[a-z])(?![a-z0-9])/g, (_, pre, run) => pre + run.replace(/[^a-z]/g, ""));
}

const esc = (w: string) => normalizeText(w).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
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
