/** Frase que aparece en la nube: la destacada por el autor o el inicio del texto. */
export function excerpt(content: string, highlight: string | null, max = 140): string {
  if (highlight?.trim()) return highlight.trim();
  const text = content.trim().replace(/\s+/g, " ").replace(/^["“”«]+|["“”»]+$/g, "");
  const first = text.match(/^.+?[.!?…](?=\s|$)/)?.[0];
  if (first && first.length <= max) return first;
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  return cut.slice(0, cut.lastIndexOf(" ") > 60 ? cut.lastIndexOf(" ") : max).replace(/[,;:]$/, "") + "…";
}

export function timeAgo(iso: string) {
  const s = Math.floor((Date.now() - new Date(iso).getTime()) / 1000);
  if (s < 60) return "hace un momento";
  const m = Math.floor(s / 60);
  if (m < 60) return `hace ${m} min`;
  const h = Math.floor(m / 60);
  if (h < 24) return `hace ${h} h`;
  const d = Math.floor(h / 24);
  if (d < 30) return `hace ${d} ${d === 1 ? "día" : "días"}`;
  return new Date(iso).toLocaleDateString("es");
}
