import json, re, sys
sys.path.insert(0, __import__('os').path.dirname(__file__))
from topics import T
b = json.load(open(sys.argv[1]))
def clean(s):
    s = re.sub(r'([;:,.?!])(?=[A-Za-zÁÉÍÓÚÑáéíóúñ¿¡])', r'\1 ', s.strip())
    return re.sub(r'\s+', ' ', s)
out = {}
refs = set()
for k, v in T.items():
    vs = []
    for bk, name, c, a, z, exp in v["verses"]:
        txt = " ".join(clean(b[bk][str(c)][str(n)]) for n in range(a, z + 1))
        ref = f"{name} {c}:{a}" + (f"-{z}" if z != a else "")
        for n in range(a, z + 1): refs.add((bk, c, n))
        vs.append({"ref": ref, "text": txt, "today": exp})
    out[k] = {"label": v["label"], "keywords": v["keywords"], "intro": v["intro"], "verses": vs}
print(f"// versículos únicos: {len(refs)}", file=sys.stderr)
ts = '''// Generado a partir de la Reina-Valera 1960. No editar los textos bíblicos a mano.
// Texto bíblico: Reina-Valera 1960™ © Sociedades Bíblicas en América Latina, 1960.
// Derechos renovados 1988, Sociedades Bíblicas Unidas. Utilizado con permiso.
// (Uso permitido: hasta 500 versículos con este aviso; aquí hay %d.)
// "today" es una explicación en palabras sencillas escrita para este sitio; no es una traducción bíblica.

export type Verse = { ref: string; text: string; today: string };
export type Topic = { label: string; keywords: string[]; intro: string; verses: Verse[] };

export const TOPICS: Record<string, Topic> = %s;
''' % (len(refs), json.dumps(out, ensure_ascii=False, indent=2))
open(sys.argv[2], 'w').write(ts)
for k,v in out.items():
    for x in v["verses"][:1]: print(k, x["ref"], "|", x["text"][:90])
