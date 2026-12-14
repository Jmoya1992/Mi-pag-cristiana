"""Genera public/emojis/es.json (emojis en español, por categoría) y copia las imágenes Twemoji usadas.

Uso:
  npm pack emojibase-data @twemoji/svg   # descomprimir cada uno en su carpeta
  python3 scripts/emojis/build.py ruta/emojibase/package ruta/twemoji-svg/package
Solo incluye emojis hasta la versión 14 para que se vean bien en celulares no tan nuevos.
Imágenes: Twemoji (https://github.com/jdecked/twemoji), licencia CC BY 4.0.
"""
import json, os, shutil, sys

pkg, tw = sys.argv[1], sys.argv[2]
es = {e["hexcode"]: e for e in json.load(open(os.path.join(pkg, "es/compact.json")))}
en = json.load(open(os.path.join(pkg, "en/data.json")))


def tw_code(emoji):
    """Nombre de archivo Twemoji: se quita FE0F salvo en secuencias con ZWJ (200D)."""
    if "‍" not in emoji:
        emoji = emoji.replace("️", "")
    return "-".join(f"{ord(ch):x}" for ch in emoji)


GROUPS = {0: "caras", 1: "personas", 3: "naturaleza", 4: "comida", 5: "lugares", 6: "actividades", 7: "objetos", 8: "simbolos", 9: "banderas"}
out = {g: [] for g in GROUPS.values()}
dest = "public/emojis/tw"
shutil.rmtree(dest, ignore_errors=True)
os.makedirs(dest)
missing = 0
for e in sorted(en, key=lambda x: x.get("order", 1e9)):
    g = e.get("group")
    if g not in GROUPS or e.get("version", 99) > 14:
        continue
    s = es.get(e["hexcode"])
    if not s:
        continue
    code = tw_code(s["unicode"])
    src = os.path.join(tw, f"{code}.svg")
    if not os.path.exists(src):
        missing += 1
        continue
    shutil.copy(src, os.path.join(dest, f"{code}.svg"))
    words = (s["label"] + "|" + " ".join(s.get("tags", []))).lower()
    out[GROUPS[g]].append([s["unicode"], words, code])

with open("public/emojis/es.json", "w", encoding="utf-8") as f:
    json.dump(out, f, ensure_ascii=False, separators=(",", ":"))
print({k: len(v) for k, v in out.items()}, "sin imagen:", missing, os.path.getsize("public/emojis/es.json"))
