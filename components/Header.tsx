"use client";
import Link from "next/link";
import Avatar from "./Avatar";
import { useSession } from "@/lib/useSession";

export default function Header() {
  const { session, profile } = useSession();
  return (
    <header className="header">
      <Link href="/" className="brand">Refugio de Vida</Link>
      <nav>
        {session ? (
          <Link href="/perfil" className="nav-profile" title="Mi perfil">
            <Avatar name={profile?.display_name ?? null} url={profile?.avatar_url ?? null} size={34} />
          </Link>
        ) : (
          <>
            <Link href="/entrar">Entrar</Link>
            <Link href="/registro" className="btn">Registrarme</Link>
          </>
        )}
      </nav>
    </header>
  );
}
