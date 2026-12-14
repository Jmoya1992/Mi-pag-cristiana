import Link from "next/link";
import { notFound } from "next/navigation";
import { AdivinaPersonaje, AdivinaVersiculo, CompletaVersiculo, IdentificaPersonaje } from "@/components/Games";
import { GAMES } from "@/lib/juegosLista";

const COMPONENTS: Record<string, () => React.ReactNode> = {
  "adivina-el-personaje": AdivinaPersonaje,
  "adivina-el-versiculo": AdivinaVersiculo,
  "completa-el-versiculo": CompletaVersiculo,
  "identifica-al-personaje": IdentificaPersonaje,
};

export function generateStaticParams() {
  return GAMES.map((g) => ({ juego: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ juego: string }> }) {
  const { juego } = await params;
  const g = GAMES.find((x) => x.slug === juego);
  return {
    title: g ? `${g.title} · Juegos cristianos` : "Juegos cristianos",
    description: g ? `${g.title}: ${g.sub}. Juego bíblico gratis en Refugio de Vida.` : undefined,
    alternates: { canonical: `/juegos/${juego}` },
  };
}

export default async function Juego({ params }: { params: Promise<{ juego: string }> }) {
  const { juego } = await params;
  const game = GAMES.find((g) => g.slug === juego);
  const Game = COMPONENTS[juego];
  if (!game || !Game) notFound();
  return (
    <div className="games">
      <Link href="/juegos" className="back back-light">← Juegos cristianos</Link>
      <section className="intro">
        <h1>{game.title}</h1>
        <p>{game.sub}</p>
      </section>
      <Game />
    </div>
  );
}
