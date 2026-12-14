"use client";
import { useRouter } from "next/navigation";
import { tieneGroserias } from "@/lib/groserias";
import { useEffect, useState } from "react";
import Avatar from "@/components/Avatar";
import { checkImage, moderationMessage } from "@/lib/moderation";
import { supabase, uploadAvatar, validateAvatar } from "@/lib/supabase";
import { useSession } from "@/lib/useSession";

export default function Perfil() {
  const router = useRouter();
  const { session, profile, setProfile, loading } = useSession();
  const [name, setName] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!loading && !session) router.replace("/entrar");
  }, [loading, session, router]);

  useEffect(() => {
    if (profile) setName(profile.display_name);
  }, [profile]);

  if (!session || !profile) return <p className="muted center">Cargando…</p>;
  const uid = session.user.id;

  async function changePhoto(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    e.target.value = "";
    if (!f || !profile) return;
    let problem = validateAvatar(f);
    if (problem) return setError(problem);
    setBusy(true);
    setError("");
    setMsg("Revisando la foto…");
    try {
      problem = await checkImage(f);
    } catch {
      problem = "No se pudo revisar la foto. Intenta con otra.";
    }
    if (problem) {
      setBusy(false);
      setMsg("");
      return setError(problem);
    }
    try {
      const url = await uploadAvatar(uid, f);
      setProfile({ ...profile, avatar_url: url });
      setMsg("Foto actualizada.");
    } catch {
      setMsg("");
      setError("No se pudo subir la foto.");
    }
    setBusy(false);
  }

  async function removePhoto() {
    if (!profile) return;
    setBusy(true);
    const { error } = await supabase.from("profiles").update({ avatar_url: null }).eq("id", uid);
    setBusy(false);
    if (error) return setError("No se pudo quitar la foto.");
    setProfile({ ...profile, avatar_url: null });
    setMsg("Foto quitada.");
  }

  async function saveName(e: React.FormEvent) {
    e.preventDefault();
    const n = name.trim();
    if (!n || !profile) return;
    if (tieneGroserias(n)) return setError("Ese nombre contiene palabras no permitidas.");
    setBusy(true);
    const { error } = await supabase.from("profiles").update({ display_name: n }).eq("id", uid);
    setBusy(false);
    if (error) return setError(moderationMessage(error) ?? "No se pudo guardar el nombre.");
    setProfile({ ...profile, display_name: n });
    setMsg("Nombre guardado.");
  }

  async function logout() {
    await supabase.auth.signOut();
    router.push("/");
  }

  return (
    <div className="card form">
      <h1>Mi perfil</h1>
      <div className="avatar-pick">
        <Avatar name={profile.display_name} url={profile.avatar_url} size={72} />
        <label className="btn-outline">
          {profile.avatar_url ? "Cambiar foto" : "Subir foto"}
          <input type="file" accept="image/jpeg,image/png,image/webp" onChange={changePhoto} hidden disabled={busy} />
        </label>
        {profile.avatar_url && <button className="link" onClick={removePhoto} disabled={busy}>Quitar foto</button>}
      </div>
      <form onSubmit={saveName} className="form-inline">
        <label>Nombre<input required maxLength={60} value={name} onChange={(e) => setName(e.target.value)} /></label>
        <button className="btn" disabled={busy}>Guardar</button>
      </form>
      {msg && <p className="ok">{msg}</p>}
      {error && <p className="error">{error}</p>}
      <button className="btn-outline" onClick={logout}>Cerrar sesión</button>
    </div>
  );
}
