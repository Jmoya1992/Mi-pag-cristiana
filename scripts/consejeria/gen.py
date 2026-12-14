"""Genera lib/consejeria.ts con los textos RVR1960 de las citas de content.py.
Uso: python3 scripts/consejeria/gen.py "RVR1960 - Spanish.json" lib/consejeria.ts"""
import json, os, re, sys
here = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, here)
sys.path.insert(0, os.path.join(here, "..", "versiculos"))
from content import C
from topics import T

JSON_NAME = {"Juan": "S.Juan", "Mateo": "S. Mateo", "Lucas": "S. Lucas", "Marcos": "S. Marcos"}
b = json.load(open(sys.argv[1]))

def clean(s):
    s = re.sub(r'([;:,.?!])(?=[A-Za-zÁÉÍÓÚÑáéíóúñ¿¡])', r'\1 ', s.strip())
    return re.sub(r'\s+', ' ', s)

refs = set()
for v in T.values():
    for bk, _, ch, a, z, _ in v["verses"]:
        refs |= {(bk, ch, n) for n in range(a, z + 1)}
out = []
for t in C:
    verses = []
    for name, ch, a, z in t["verses"]:
        bk = JSON_NAME.get(name, name)
        txt = " ".join(clean(b[bk][str(ch)][str(n)]) for n in range(a, z + 1))
        refs |= {(bk, ch, n) for n in range(a, z + 1)}
        verses.append({"ref": f"{name} {ch}:{a}" + (f"-{z}" if z != a else ""), "text": txt})
    out.append({**t, "verses": verses, "sections": [{"title": s, "steps": st} for s, st in t["sections"]]})
total = len(refs)
assert total <= 450, f"Demasiados versículos RVR1960 ({total}); el límite sin permiso es 500"
print(f"versículos RVR1960 únicos en el sitio (chat + consejería): {total}", file=sys.stderr)
ts = '''// Generado por scripts/consejeria/gen.py. Editar el contenido en scripts/consejeria/content.py.
// Texto bíblico: Reina-Valera 1960™ © Sociedades Bíblicas en América Latina, 1960.
// Derechos renovados 1988, Sociedades Bíblicas Unidas. Utilizado con permiso.
// Versículos RVR1960 únicos en todo el sitio: %d (límite sin permiso escrito: 500).

export type Counsel = {
  slug: string;
  title: string;
  scene: string;
  intro: string;
  verses: { ref: string; text: string }[];
  sections: { title: string; steps: string[] }[];
  prayer: string;
  help: string | null;
};

export const COUNSEL: Counsel[] = %s;
''' % (total, json.dumps(out, ensure_ascii=False, indent=2))
open(sys.argv[2], "w").write(ts)
