"use client";
import Link from "next/link";
import PasswordInput from "@/components/PasswordInput";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function Entrar() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
    setBusy(false);
    if (error) {
      return setError(
        error.message.includes("Email not confirmed")
          ? "Primero confirma tu correo con el enlace que te enviamos."
          : "Correo o contraseña incorrectos."
      );
    }
    router.push("/");
  }

  return (
    <form className="card form" onSubmit={submit}>
      <h1>Entrar</h1>
      <label>Correo<input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" /></label>
      <label>Contraseña<PasswordInput required value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" /></label>
      {error && <p className="error">{error}</p>}
      <button className="btn" disabled={busy}>{busy ? "Entrando…" : "Entrar"}</button>
      <p className="muted">¿No tienes cuenta? <Link href="/registro">Regístrate</Link></p>
    </form>
  );
}
