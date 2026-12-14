import Link from "next/link";
import { GAMES } from "@/lib/juegosLista";

export const metadata = {
  title: "Juegos cristianos",
  description: "Juegos bíblicos gratis: adivina el personaje, adivina el versículo, completa el versículo e identifica quién lo dijo.",
  alternates: { canonical: "/juegos" },
};

export default function Juegos() {
  return (
    <div className="games">
      <section className="intro">
        <h1>Juegos cristianos</h1>
        <p>Aprende la Palabra jugando.</p>
      </section>
      <div className="game-list">
        {GAMES.map((g) => (
          <Link key={g.slug} href={`/juegos/${g.slug}`} className="game-link">
            <strong>{g.title}</strong>
            <span>{g.sub}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
