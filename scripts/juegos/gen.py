"""Genera lib/juegos.ts. Uso: python3 scripts/juegos/gen.py public/biblia/rv1909 lib/juegos.ts"""
import json, os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from content import PERSONAJES, VERSICULOS, FRASES
src, out = sys.argv[1], sys.argv[2]
people = [{"answer": a, "clues": c, "wrong": w, "ref": r} for a, c, w, r in PERSONAJES]
verses = []
for book, name, ch, v, word, wrong in VERSICULOS:
    text = json.load(open(os.path.join(src, f"{book}.json")))[ch - 1][v - 1]
    if name == "Salmos":  # quitar títulos del salmo y letras hebreas (ej. "Salmo de David.", "NUN.")
        text = re.sub(r"^[A-ZÁÉÍÓÚÑ]+\.\s+", "", text)
        text = re.sub(r"^.*?(?=\b[A-ZÁÉÍÓÚÑ]{3,}\b)", "", text)
    # primera palabra en mayúsculas al inicio del capítulo (estilo de la edición impresa)
    text = re.sub(r"\b([A-ZÁÉÍÓÚÑ])([A-ZÁÉÍÓÚÑ]+)\b", lambda m: m.group(1) + m.group(2).lower(), text)
    text = text.replace("Jehova ", "Jehová ")
    m = re.search(r"(?<![\wáéíóúñÁÉÍÓÚÑ])" + re.escape(word) + r"(?![\wáéíóúñÁÉÍÓÚÑ])", text)
    assert m, f"'{word}' no está en {name} {ch}:{v}: {text}"
    verses.append({"ref": f"{name} {ch}:{v}", "before": text[:m.start()], "after": text[m.end():], "answer": word, "wrong": wrong})
quotes = []
for book, name, ch, v, frag, who, wrong in FRASES:
    text = json.load(open(os.path.join(src, f"{book}.json")))[ch - 1][v - 1]
    assert frag in text, f"'{frag}' no está en {name} {ch}:{v}: {text}"
    quotes.append({"ref": f"{name} {ch}:{v}", "quote": frag, "answer": who, "wrong": wrong})
open(out, "w").write(
    "// Generado por scripts/juegos/gen.py. Editar en scripts/juegos/content.py.\n"
    "// Versículos: Reina-Valera 1909 (dominio público).\n\n"
    "export type Person = { answer: string; clues: string[]; wrong: string[]; ref: string };\n"
    "export type VerseQ = { ref: string; before: string; after: string; answer: string; wrong: string[] };\n\n"
    f"export const PEOPLE: Person[] = {json.dumps(people, ensure_ascii=False, indent=2)};\n\n"
    f"export const VERSES: VerseQ[] = {json.dumps(verses, ensure_ascii=False, indent=2)};\n\n"
    "export type Quote = { ref: string; quote: string; answer: string; wrong: string[] };\n"
    f"export const QUOTES: Quote[] = {json.dumps(quotes, ensure_ascii=False, indent=2)};\n")
for x in verses: print(x["ref"], "|", x["before"][-40:], "[", x["answer"], "]", x["after"][:30])
