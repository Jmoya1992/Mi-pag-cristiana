"""Genera public/emojis/es.json (emojis en español, por categoría) desde emojibase-data.

Uso: npm pack emojibase-data && tar xzf emojibase-data-*.tgz
     python3 scripts/emojis/build.py ruta/a/package
Solo incluye emojis hasta la versión 14 para que se vean bien en celulares no tan nuevos.
"""
import json, sys, os

pkg = sys.argv[1]
es = {e["hexcode"]: e for e in json.load(open(os.path.join(pkg, "es/compact.json")))}
en = json.load(open(os.path.join(pkg, "en/data.json")))

GROUPS = {0: "caras", 1: "personas", 3: "naturaleza", 4: "comida", 5: "lugares", 6: "actividades", 7: "objetos", 8: "simbolos", 9: "banderas"}
out = {g: [] for g in GROUPS.values()}
for e in sorted(en, key=lambda x: x.get("order", 1e9)):
    g = e.get("group")
    if g not in GROUPS or e.get("version", 99) > 14:
        continue
    s = es.get(e["hexcode"])
    if not s:
        continue
    words = " ".join([s["label"], *s.get("tags", [])]).lower()
    out[GROUPS[g]].append([s["unicode"], words])

os.makedirs("public/emojis", exist_ok=True)
with open("public/emojis/es.json", "w", encoding="utf-8") as f:
    json.dump(out, f, ensure_ascii=False, separators=(",", ":"))
print({k: len(v) for k, v in out.items()}, os.path.getsize("public/emojis/es.json"))
