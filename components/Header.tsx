"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Avatar from "./Avatar";
import { useSession } from "@/lib/useSession";
import { COUNSEL } from "@/lib/consejeria";
import { GAMES } from "@/lib/juegosLista";
import { CHAT_NAME, openChat } from "@/lib/vozDeDios";
import { openThought } from "@/lib/pensar";

/** Menú lateral (izquierda en computadora, desplegable en celular). */
export default function Header() {
  const { session, profile } = useSession();
  const pathname = usePathname();
  const [menu, setMenu] = useState(false);

  useEffect(() => setMenu(false), [pathname]);

  const item = (href: string, label: string, sub?: string) => (
    <Link key={href} href={href} className={`side-item${pathname === href ? " active" : ""}`}>
      {label}
      {sub && <small className="side-item-sub">{sub}</small>}
    </Link>
  );

  return (
    <>
      <div className="topbar">
        <button className="burger" onClick={() => setMenu(true)} aria-label="Abrir menú">☰</button>
        <Link href="/" className="brand">Refugio de Vida</Link>
        <span className="topbar-space" />
        {pathname !== "/" && (
          <Link href="/" className="home-pill" aria-label="Ir al inicio">🏠 Inicio</Link>
        )}
      </div>
      {menu && <div className="side-backdrop" onClick={() => setMenu(false)} />}
      <aside className={`sidebar${menu ? " open" : ""}`}>
        <Link href="/" className="brand side-brand">Refugio de Vida</Link>
        <nav className="side-nav">
          <Link href="/" className={`side-item side-home${pathname === "/" ? " active" : ""}`}>
            <span aria-hidden="true">🏠</span> Inicio
          </Link>
          <button
            className="side-item"
            onClick={() => { setMenu(false); openThought(); }}
          >
            Pensamientos
            <small className="side-item-sub">¿Qué estás pensando?</small>
          </button>
          {item("/testimonios", "Testimonios", "Lo que Dios ha hecho")}
          {item("/biblia", "La voz de Dios", "Biblia")}
          <button className="side-item" onClick={() => { setMenu(false); openChat(); }}>{CHAT_NAME}</button>
          <details className="side-group" open={pathname.startsWith("/consejeria")}>
            <summary className={`side-item${pathname.startsWith("/consejeria") ? " active" : ""}`}>Consejería</summary>
            <div className="side-sub">
              {COUNSEL.map((c) => item(`/consejeria/${c.slug}`, c.title))}
            </div>
          </details>
          <details className="side-group" open={pathname.startsWith("/juegos")}>
            <summary className={`side-item${pathname.startsWith("/juegos") ? " active" : ""}`}>Juegos cristianos</summary>
            <div className="side-sub">
              {GAMES.map((g) => item(`/juegos/${g.slug}`, g.title))}
            </div>
          </details>
          <button className="side-item" onClick={() => { setMenu(false); openThought("testimonio"); }}>Compartir testimonio</button>
        </nav>
        <div className="side-user">
          {session ? (
            <Link href="/perfil" className="side-profile">
              <Avatar name={profile?.display_name ?? null} url={profile?.avatar_url ?? null} size={36} />
              <span>{profile?.display_name ?? "Mi perfil"}</span>
            </Link>
          ) : (
            <>
              <Link href="/registro" className="btn">Registrarme</Link>
              <Link href="/entrar" className="btn-outline">Entrar</Link>
            </>
          )}
        </div>
      </aside>
    </>
  );
}
