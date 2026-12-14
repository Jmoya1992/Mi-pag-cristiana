"use client";
import Link from "next/link";
import { tieneGroserias } from "@/lib/groserias";
import PasswordInput from "@/components/PasswordInput";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Avatar from "@/components/Avatar";
import { checkImage, isOffensive } from "@/lib/moderation";
import { supabase, uploadAvatar, validateAvatar } from "@/lib/supabase";

export default function Registro() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const [checking, setChecking] = useState(false);

  async function pick(e: React.ChangeEvent<HTMLInputElement>) {
    const input = e.target;
    const f = input.files?.[0] ?? null;
    if (f) {
      let problem = validateAvatar(f);
      if (!problem) {
        setChecking(true);
        try {
          problem = await checkImage(f);
        } catch {
          problem = "No se pudo revisar la foto. Intenta con otra.";
        }
        setChecking(false);
      }
      if (problem) {
        setError(problem);
        input.value = "";
        return;
      }
    }
    setError("");
    setFile(f);
    setPreview(f ? URL.createObjectURL(f) : null);
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (password.length < 8) return setError("La contraseña debe tener al menos 8 caracteres.");
    if (tieneGroserias(name)) return setError("Ese nombre contiene palabras no permitidas.");
    setBusy(true);
    setError("");
    try {
      if (await isOffensive(name)) {
        setBusy(false);
        return setError("Ese nombre contiene palabras no permitidas.");
      }
    } catch {
      /* si la revisión falla, la base de datos igual bloquea el nombre */
    }
    const { data, error } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: {
        data: { display_name: name.trim() },
        emailRedirectTo: typeof window !== "undefined" ? window.location.origin : undefined,
      },
    });
    if (error) {
      setBusy(false);
      return setError(
        error.message.includes("already registered")
          ? "Ese correo ya está registrado. Intenta entrar."
          : "No se pudo crear la cuenta. Revisa los datos e intenta de nuevo."
      );
    }
    // Con confirmación de correo activada no hay sesión todavía: la foto se sube luego en "Mi perfil".
    if (data.session && data.user && file) {
      try {
        await uploadAvatar(data.user.id, file);
      } catch {
        /* la cuenta ya existe; la foto puede subirse luego en Mi perfil */
      }
    }
    setBusy(false);
    if (data.session) router.push("/");
    else setSent(true);
  }

  if (sent) {
    return (
      <div className="card form">
        <h1>Revisa tu correo</h1>
        <p>Te enviamos un enlace a <strong>{email}</strong> para confirmar tu cuenta.</p>
        <p className="muted">Después de confirmar, entra y añade tu foto en &quot;Mi perfil&quot;.</p>
        <Link href="/entrar" className="btn">Ir a entrar</Link>
      </div>
    );
  }

  return (
    <form className="card form" onSubmit={submit}>
      <h1>Crear cuenta</h1>
      <div className="avatar-pick">
        <Avatar name={name || null} url={preview} size={72} />
        <label className="btn-outline">
          {checking ? "Revisando la foto…" : file ? "Cambiar foto" : "Subir foto (opcional)"}
          <input type="file" accept="image/jpeg,image/png,image/webp" onChange={pick} hidden disabled={checking} />
        </label>
      </div>
      <label>Nombre<input required maxLength={60} value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" /></label>
      <label>Correo<input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" /></label>
      <label>Contraseña (mínimo 8)<PasswordInput required minLength={8} value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="new-password" /></label>
      <p className="muted small">Si no subes foto, se mostrará la inicial de tu nombre. Al publicar podrás elegir aparecer como anónimo.</p>
      {error && <p className="error">{error}</p>}
      <button className="btn" disabled={busy || checking}>{busy ? "Creando…" : "Crear cuenta"}</button>
      <p className="muted">¿Ya tienes cuenta? <Link href="/entrar">Entrar</Link></p>
    </form>
  );
}
