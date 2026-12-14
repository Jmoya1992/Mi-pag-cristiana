/* eslint-disable @next/next/no-img-element */
type Props = { name: string | null; url: string | null; size?: number };

export default function Avatar({ name, url, size = 44 }: Props) {
  const style = { width: size, height: size, fontSize: size * 0.42 };
  if (url) {
    return <img className="avatar" src={url} alt={name ?? "Foto"} style={style} />;
  }
  const initial = name ? name.trim().charAt(0).toUpperCase() : "✝";
  return (
    <span className="avatar avatar-initial" style={style} aria-hidden="true">
      {initial}
    </span>
  );
}
