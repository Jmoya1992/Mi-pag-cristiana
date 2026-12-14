import Link from "next/link";
import PeaceScene from "@/components/PeaceScene";
import { COUNSEL } from "@/lib/consejeria";

export const metadata = { title: "Consejería · Refugio de Vida" };

export default function Consejeria() {
  return (
    <>
      <section className="intro">
        <h1>Consejería</h1>
        <p>Palabra de Dios y pasos prácticos para enfrentar lo que estás viviendo.</p>
      </section>
      <div className="counsel-grid">
        {COUNSEL.map((c) => (
          <Link key={c.slug} href={`/consejeria/${c.slug}`} className="counsel-card">
            <PeaceScene scene={c.scene} className="counsel-thumb" />
            <span className="counsel-title">{c.title}</span>
          </Link>
        ))}
      </div>
    </>
  );
}
