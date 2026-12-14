"use client";
import { useEffect, useRef, useState } from "react";
import { DAILY } from "@/lib/mensajeDiario";

const SIZE = 1080;
const SITE = "Refugio de Vida";

/** Mensaje del día según la fecha local de quien visita (cambia a medianoche). */
function todayMessage() {
  const now = new Date();
  const day = Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000);
  return DAILY[day % DAILY.length];
}

function wrap(ctx: CanvasRenderingContext2D, text: string, maxWidth: number) {
  const lines: string[] = [];
  let line = "";
  for (const word of text.split(" ")) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else line = test;
  }
  if (line) lines.push(line);
  return lines;
}

function cloud(ctx: CanvasRenderingContext2D, x: number, y: number, s: number, alpha: number) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = "#fff";
  ctx.beginPath();
  ctx.ellipse(x, y, 120 * s, 38 * s, 0, 0, Math.PI * 2);
  ctx.arc(x - 40 * s, y - 25 * s, 45 * s, 0, Math.PI * 2);
  ctx.arc(x + 25 * s, y - 35 * s, 55 * s, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function draw(canvas: HTMLCanvasElement, text: string, ref: string) {
  const ctx = canvas.getContext("2d")!;
  canvas.width = SIZE;
  canvas.height = SIZE;
  const sky = ctx.createLinearGradient(0, 0, 0, SIZE);
  sky.addColorStop(0, "#3d9be9");
  sky.addColorStop(0.55, "#8cc9f6");
  sky.addColorStop(1, "#e3f3ff");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, SIZE, SIZE);
  const sun = ctx.createRadialGradient(880, 140, 10, 880, 140, 520);
  sun.addColorStop(0, "rgba(255,252,232,.95)");
  sun.addColorStop(0.25, "rgba(255,244,205,.5)");
  sun.addColorStop(1, "rgba(255,244,205,0)");
  ctx.fillStyle = sun;
  ctx.fillRect(0, 0, SIZE, SIZE);
  cloud(ctx, 170, 150, 1.1, 0.8);
  cloud(ctx, 930, 860, 1.4, 0.7);
  cloud(ctx, 120, 930, 0.9, 0.6);

  const body = text.replace(/[,;:]$/, "…");
  ctx.textAlign = "center";
  ctx.fillStyle = "#fff";
  ctx.shadowColor = "rgba(20,60,110,.45)";
  ctx.shadowBlur = 18;
  let size = 64;
  let lines: string[];
  do {
    ctx.font = `italic ${size}px Georgia, "Times New Roman", serif`;
    lines = wrap(ctx, `“${body}”`, 860);
    size -= 4;
  } while (lines.length * size * 1.4 > 560 && size > 34);
  const lh = (size + 4) * 1.4;
  const top = SIZE / 2 - (lines.length * lh) / 2 + 10;
  ctx.font = `600 34px Georgia, serif`;
  ctx.fillText("MENSAJE DEL DÍA", SIZE / 2, top - 70);
  ctx.font = `italic ${size + 4}px Georgia, "Times New Roman", serif`;
  lines.forEach((l, i) => ctx.fillText(l, SIZE / 2, top + i * lh + lh / 2));
  ctx.font = `bold 42px Georgia, serif`;
  ctx.fillText(ref, SIZE / 2, top + lines.length * lh + 60);

  ctx.shadowBlur = 0;
  ctx.globalAlpha = 0.85;
  ctx.fillStyle = "#1f4e7a";
  ctx.font = `36px Georgia, serif`;
  ctx.fillText(`✦ ${SITE} ✦`, SIZE / 2, SIZE - 50);
  ctx.globalAlpha = 1;
}

export default function DailyMessage() {
  const [msg, setMsg] = useState<(typeof DAILY)[number] | null>(null);
  const [img, setImg] = useState<string | null>(null);
  const [status, setStatus] = useState("");
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => setMsg(todayMessage()), []);

  useEffect(() => {
    if (!msg || !canvasRef.current) return;
    draw(canvasRef.current, msg.text, msg.ref);
    setImg(canvasRef.current.toDataURL("image/png"));
  }, [msg]);

  function blob(): Promise<Blob> {
    return new Promise((res, rej) => canvasRef.current!.toBlob((b) => (b ? res(b) : rej()), "image/png"));
  }
  const fileName = () => `mensaje-del-dia-${msg!.ref.replace(/[^\wáéíóúñ]+/gi, "-")}.png`;

  async function copy() {
    try {
      await navigator.clipboard.write([new ClipboardItem({ "image/png": blob() })]);
      setStatus("Imagen copiada. Ya puedes pegarla donde quieras.");
    } catch {
      setStatus("Tu navegador no permite copiar imágenes; usa «Descargar».");
    }
  }

  function download() {
    const a = document.createElement("a");
    a.href = img!;
    a.download = fileName();
    a.click();
    setStatus("Imagen descargada.");
  }

  async function share() {
    try {
      const file = new File([await blob()], fileName(), { type: "image/png" });
      await navigator.share({ files: [file], text: `${msg!.text} (${msg!.ref})` });
    } catch {
      /* compartir cancelado */
    }
  }

  const canShare = typeof navigator !== "undefined" && "canShare" in navigator;

  if (!msg) return null;
  return (
    <section className="daily">
      <canvas ref={canvasRef} hidden />
      {img && <img src={img} alt={`Mensaje del día: ${msg.text} ${msg.ref}`} className="daily-img" />}
      <div className="daily-body">
        <span className="daily-label">Mensaje del día</span>
        <p className="daily-text">«{msg.text}»</p>
        <p className="daily-ref">{msg.ref} · RV1909</p>
        <p className="daily-context"><strong>Contexto:</strong> {msg.context}</p>
        <div className="daily-actions">
          <button className="btn" onClick={copy} disabled={!img}>Copiar imagen</button>
          <button className="btn-outline" onClick={download} disabled={!img}>Descargar imagen</button>
          {canShare && <button className="btn-outline" onClick={share} disabled={!img}>Compartir</button>}
        </div>
        {status && <p className="muted small">{status}</p>}
      </div>
    </section>
  );
}
