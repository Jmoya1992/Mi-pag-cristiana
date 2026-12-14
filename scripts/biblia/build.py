"""Convierte la Reina-Valera 1909 (dominio público) a public/biblia/rv1909/<libro>.json.
Fuente: https://github.com/flogvit/free-bible (generate/bibles_raw/rv_1909).
Uso: python3 scripts/biblia/build.py <carpeta rv_1909> public/biblia/rv1909"""
import json, os, sys
src, dst = sys.argv[1], sys.argv[2]
os.makedirs(dst, exist_ok=True)
for book in range(1, 67):
    folder = os.path.join(src, str(book))
    chapters = sorted((int(f[:-5]) for f in os.listdir(folder) if f.endswith(".json")))
    data = []
    for ch in chapters:
        verses = sorted(json.load(open(os.path.join(folder, f"{ch}.json"))), key=lambda v: v["verseId"])
        data.append([" ".join(v["text"].split()) for v in verses])
    json.dump(data, open(os.path.join(dst, f"{book}.json"), "w"), ensure_ascii=False, separators=(",", ":"))
print("ok")
