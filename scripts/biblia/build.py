"""Convierte la Reina-Valera 1909 (dominio público) a public/biblia/rv1909/<libro>.json.
Fuente: edición normalizada de https://github.com/iglesianazaret/biblia-reina-valera-1909-base-datos-sql
(erratas corregidas y acentuación actual; mismas palabras que el original).
Uso: python3 scripts/biblia/build.py data.sql public/biblia/rv1909"""
import json, os, re, sys
from collections import defaultdict
src, dst = sys.argv[1], sys.argv[2]
os.makedirs(dst, exist_ok=True)
rows = re.findall(r"^\s*\((\d+), (\d+), (\d+), '((?:[^']|'')*)'\)[,;]\s*$", open(src, encoding="utf-8").read(), re.M)
books = defaultdict(lambda: defaultdict(dict))
for b, c, v, t in rows:
    books[int(b)][int(c)][int(v)] = " ".join(t.replace("''", "'").split())
assert len(books) == 66, len(books)
# Erratas detectadas en la fuente: (libro, cap, vers): (texto erróneo, corrección)
ERRATA = {(19, 30, 5): ("durará el lloró", "durará el lloro")}
for (b, c, v), (bad, good) in ERRATA.items():
    assert bad in books[b][c][v], (b, c, v)
    books[b][c][v] = books[b][c][v].replace(bad, good)
total = 0
for b, chapters in books.items():
    data = []
    for c in range(1, max(chapters) + 1):
        vs = chapters[c]
        assert sorted(vs) == list(range(1, len(vs) + 1)), (b, c)
        data.append([vs[v] for v in range(1, len(vs) + 1)])
        total += len(vs)
    json.dump(data, open(os.path.join(dst, f"{b}.json"), "w"), ensure_ascii=False, separators=(",", ":"))
print("versículos:", total)
