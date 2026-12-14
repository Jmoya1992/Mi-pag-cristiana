"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Avatar from "./Avatar";
import { useSession } from "@/lib/useSession";
import { openChat } from "@/lib/vozDeDios";

/** Menú lateral (izquierda en computadora, desplegable en celular). */
export default function Header() {
  const { session, profile } = useSession();
  const pathname = usePathname();
  const [menu, setMenu] = useState(false);

  useEffect(() => setMenu(false), [pathname]);

  const item = (href: string, label: string) => (
    <Link href={href} className={`side-item${pathname === href ? " active" : ""}`}>{label}</Link>
  );

  return (
    <>
      <div className="topbar">
        <button className="burger" onClick={() => setMenu(true)} aria-label="Abrir menú">☰</button>
        <Link href="/" className="brand">Refugio de Vida</Link>
        <span className="topbar-space" />
      </div>
      {menu && <div className="side-backdrop" onClick={() => setMenu(false)} />}
      <aside className={`sidebar${menu ? " open" : ""}`}>
        <Link href="/" className="brand side-brand">Refugio de Vida</Link>
        <nav className="side-nav">
          {item("/", "Pensamientos")}
          <button className="side-item" onClick={() => { setMenu(false); openChat(); }}>La voz de Dios</button>
          {session ? item("/#compartir", "Compartir testimonio") : item("/registro", "Compartir testimonio")}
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
