import type { MetadataRoute } from "next";
import { COUNSEL } from "@/lib/consejeria";
import { GAMES } from "@/lib/juegosLista";
import { SITE_URL } from "@/lib/sitio";

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority: number, changeFrequency: "daily" | "weekly" | "monthly") => ({
    url: `${SITE_URL}${path}`,
    changeFrequency,
    priority,
  });
  return [
    page("/", 1, "daily"),
    page("/testimonios", 0.9, "daily"),
    page("/biblia", 0.8, "monthly"),
    page("/consejeria", 0.8, "monthly"),
    ...COUNSEL.map((c) => page(`/consejeria/${c.slug}`, 0.7, "monthly")),
    page("/juegos", 0.6, "monthly"),
    ...GAMES.map((g) => page(`/juegos/${g.slug}`, 0.5, "monthly")),
  ];
}
