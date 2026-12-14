"""Genera lib/mensajeDiario.ts. Uso: python3 scripts/mensaje-diario/gen.py public/biblia/rv1909 lib/mensajeDiario.ts"""
import json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from content import M
src, out = sys.argv[1], sys.argv[2]
items = []
for b, name, c, a, z, ctx in M:
    data = json.load(open(os.path.join(src, f"{b}.json")))
    text = " ".join(data[c - 1][v - 1] for v in range(a, z + 1))
    items.append({"ref": f"{name} {c}:{a}" + (f"-{z}" if z != a else ""), "text": text, "context": ctx})
open(out, "w").write(
    "// Generado por scripts/mensaje-diario/gen.py. Texto bíblico: Reina-Valera 1909 (dominio público).\n\n"
    "export type DailyMessage = { ref: string; text: string; context: string };\n\n"
    f"export const DAILY: DailyMessage[] = {json.dumps(items, ensure_ascii=False, indent=2)};\n")
for x in items: print(x["ref"], "|", x["text"])
