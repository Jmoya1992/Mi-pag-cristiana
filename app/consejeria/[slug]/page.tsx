import Link from "next/link";
import { notFound } from "next/navigation";
import PeaceScene from "@/components/PeaceScene";
import { COUNSEL } from "@/lib/consejeria";

export function generateStaticParams() {
  return COUNSEL.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = COUNSEL.find((x) => x.slug === slug);
  return {
    title: c ? `${c.title} · Consejería bíblica` : "Consejería bíblica",
    description: c ? c.intro.slice(0, 155).replace(/\s+\S*$/, "") + "…" : undefined,
    alternates: { canonical: `/consejeria/${slug}` },
  };
}

export default async function Tema({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = COUNSEL.find((x) => x.slug === slug);
  if (!c) notFound();
  return (
    <article className="counsel">
      <Link href="/consejeria" className="back">← Consejería</Link>
      <div className="counsel-hero">
        <PeaceScene scene={c.scene} className="counsel-hero-img" />
        <h1>{c.title}</h1>
      </div>
      <p className="counsel-intro">{c.intro}</p>

      <h2>Lo que dice la Biblia</h2>
      <div className="counsel-verses">
        {c.verses.map((v) => (
          <blockquote key={v.ref} className="counsel-verse">
            <p>{v.text}</p>
            <cite>{v.ref} · RVR1960</cite>
          </blockquote>
        ))}
      </div>

      {c.sections.map((s) => (
        <section key={s.title}>
          <h2>{s.title}</h2>
          <ol className="counsel-steps">
            {s.steps.map((st) => <li key={st}>{st}</li>)}
          </ol>
        </section>
      ))}

      <h2>Oración</h2>
      <p className="counsel-prayer">{c.prayer}</p>

      {c.help && <p className="counsel-help">{c.help}</p>}
      <p className="counsel-note">
        Esta consejería es una guía basada en la Biblia; no reemplaza el acompañamiento de tu pastor ni la ayuda de un profesional de la salud.
      </p>
      <p className="legal">
        Texto bíblico: Reina-Valera 1960™ © Sociedades Bíblicas en América Latina, 1960. Derechos renovados 1988, Sociedades Bíblicas Unidas. Utilizado con permiso.
      </p>
    </article>
  );
}
