import { ImageResponse } from "next/og";

export const alt = "Refugio de Vida · Red social cristiana";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Imagen que aparece al compartir el enlace en WhatsApp, Facebook, etc. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
          background: "linear-gradient(160deg, #0828b8 0%, #0b47f0 45%, #36a9ff 100%)", color: "#fff", fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", gap: 18, marginBottom: 26 }}>
          {[0, 1, 2].map((i) => (
            <div key={i} style={{ width: 18, height: 18, borderRadius: 9, background: "#ffc21a" }} />
          ))}
        </div>
        <div style={{ display: "flex", fontSize: 110, fontWeight: 800 }}>Refugio de Vida</div>
        <div style={{ display: "flex", width: 160, height: 10, borderRadius: 10, background: "#ffc21a", margin: "22px 0 28px" }} />
        <div style={{ display: "flex", fontSize: 40, color: "#e4eeff", textAlign: "center", maxWidth: 950 }}>
          Pensamientos y testimonios de fe · Biblia · Consejería · Juegos
        </div>
      </div>
    ),
    size,
  );
}
