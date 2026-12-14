"use client";
import { useEffect, useRef, useState } from "react";
import { DAILY } from "@/lib/mensajeDiario";
import { FUENTES, type FuenteImagen } from "@/lib/fuentesImagen";
import { FONDOS_CRISTIANOS } from "@/lib/fondosCristianos";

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

type Ctx = CanvasRenderingContext2D;

function cloud(ctx: Ctx, x: number, y: number, s: number, alpha: number) {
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

function gradient(ctx: Ctx, stops: [number, string][]) {
  const g = ctx.createLinearGradient(0, 0, 0, SIZE);
  stops.forEach(([o, c]) => g.addColorStop(o, c));
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, SIZE, SIZE);
}

function glow(ctx: Ctx, x: number, y: number, r: number, color: string) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, `rgba(${color},.9)`);
  g.addColorStop(0.35, `rgba(${color},.45)`);
  g.addColorStop(1, `rgba(${color},0)`);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, SIZE, SIZE);
}

function rays(ctx: Ctx, x: number, y: number, color: string) {
  ctx.save();
  ctx.fillStyle = color;
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + Math.cos(a - 0.06) * 1600, y + Math.sin(a - 0.06) * 1600);
    ctx.lineTo(x + Math.cos(a + 0.06) * 1600, y + Math.sin(a + 0.06) * 1600);
    ctx.fill();
  }
  ctx.restore();
}

function hill(ctx: Ctx, base: number, amp: number, phase: number, color: string) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(0, SIZE);
  for (let x = 0; x <= SIZE; x += 20) ctx.lineTo(x, base + Math.sin(x / 260 + phase) * amp);
  ctx.lineTo(SIZE, SIZE);
  ctx.fill();
}

function waves(ctx: Ctx, base: number, color: string, phase: number) {
  ctx.strokeStyle = color;
  ctx.lineWidth = 3;
  for (let k = 0; k < 4; k++) {
    ctx.beginPath();
    for (let x = 0; x <= SIZE; x += 10) {
      const y = base + k * 34 + Math.sin(x / 70 + phase + k) * 6;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
}

function leaf(ctx: Ctx, x: number, y: number, s: number, rot: number, color: string) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(0, 0, 46 * s, 18 * s, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

type Fondo = { id: string; label: string; swatch: string; icon?: string; markTop?: boolean; area?: [number, number]; paint: (ctx: Ctx) => void };

const FONDOS: Fondo[] = [
  {
    id: "cielo",
    label: "Cielo",
    swatch: "linear-gradient(#bfe2fb,#f4fbff)",
    paint: (ctx) => {
      gradient(ctx, [[0, "#a9d8f8"], [0.5, "#d7eefc"], [1, "#f7fcff"]]);
      glow(ctx, 860, 170, 460, "255,248,220");
      cloud(ctx, 190, 170, 1.1, 0.9);
      cloud(ctx, 900, 900, 1.4, 0.85);
      cloud(ctx, 140, 940, 0.9, 0.8);
    },
  },
  {
    id: "amanecer",
    label: "Amanecer",
    swatch: "linear-gradient(#ffd9a8,#fff3e6)",
    paint: (ctx) => {
      gradient(ctx, [[0, "#ffc98f"], [0.45, "#ffe3c4"], [1, "#fff6ec"]]);
      rays(ctx, SIZE / 2, SIZE + 60, "rgba(255,255,255,.18)");
      glow(ctx, SIZE / 2, SIZE + 40, 620, "255,236,190");
      hill(ctx, 960, 18, 1, "rgba(240,170,120,.35)");
      hill(ctx, 1000, 14, 3, "rgba(230,150,105,.35)");
    },
  },
  {
    id: "pergamino",
    label: "Pergamino",
    swatch: "linear-gradient(#f3e6c8,#fbf4e3)",
    paint: (ctx) => {
      gradient(ctx, [[0, "#f6ead0"], [1, "#efdfbd"]]);
      const v = ctx.createRadialGradient(SIZE / 2, SIZE / 2, 300, SIZE / 2, SIZE / 2, 780);
      v.addColorStop(0, "rgba(255,250,235,0)");
      v.addColorStop(1, "rgba(160,120,60,.28)");
      ctx.fillStyle = v;
      ctx.fillRect(0, 0, SIZE, SIZE);
      ctx.strokeStyle = "rgba(140,100,45,.55)";
      ctx.lineWidth = 4;
      ctx.strokeRect(46, 46, SIZE - 92, SIZE - 92);
      ctx.lineWidth = 1.5;
      ctx.strokeRect(62, 62, SIZE - 124, SIZE - 124);
    },
  },
  {
    id: "lavanda",
    label: "Lavanda",
    swatch: "linear-gradient(#ddd0f5,#f7f2ff)",
    paint: (ctx) => {
      gradient(ctx, [[0, "#d9cbf3"], [0.55, "#ece4fb"], [1, "#fbf8ff"]]);
      rays(ctx, 540, -80, "rgba(255,255,255,.22)");
      glow(ctx, 540, -40, 560, "255,255,255");
      cloud(ctx, 880, 930, 1.3, 0.7);
      cloud(ctx, 180, 960, 1, 0.6);
    },
  },
  {
    id: "jardin",
    label: "Jardín",
    swatch: "linear-gradient(#cdeccd,#f4fbef)",
    paint: (ctx) => {
      gradient(ctx, [[0, "#e4f5df"], [0.6, "#f3fbef"], [1, "#d6eecd"]]);
      glow(ctx, 820, 150, 420, "255,250,215");
      hill(ctx, 930, 26, 0.5, "rgba(150,200,140,.55)");
      hill(ctx, 980, 20, 2.2, "rgba(110,175,110,.55)");
      leaf(ctx, 110, 120, 1.3, 0.6, "rgba(120,180,110,.45)");
      leaf(ctx, 170, 70, 1, -0.3, "rgba(120,180,110,.35)");
      leaf(ctx, 980, 420, 1.1, -0.8, "rgba(120,180,110,.3)");
    },
  },
  {
    id: "mar",
    label: "Mar en calma",
    swatch: "linear-gradient(#c3ecee,#f1fbfb)",
    paint: (ctx) => {
      gradient(ctx, [[0, "#d7f2f5"], [0.62, "#f3fcfc"], [0.63, "#bfe6ea"], [1, "#9fd6dd"]]);
      glow(ctx, 540, 660, 380, "255,250,225");
      waves(ctx, 730, "rgba(255,255,255,.65)", 0);
      waves(ctx, 880, "rgba(255,255,255,.5)", 2);
    },
  },
  ...FONDOS_CRISTIANOS,
];

const COLORES = [
  { id: "negro", label: "Negro", value: "#141414" },
  { id: "marino", label: "Azul marino", value: "#1b2f52" },
  { id: "vino", label: "Vino", value: "#6b1d2a" },
  { id: "bosque", label: "Verde bosque", value: "#1f4a2e" },
  { id: "cafe", label: "Café", value: "#4a3222" },
];

function roundRect(ctx: Ctx, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function draw(canvas: HTMLCanvasElement, text: string, ref: string, fondo: Fondo, fuente: FuenteImagen, color: string) {
  const ctx = canvas.getContext("2d")!;
  canvas.width = SIZE;
  canvas.height = SIZE;
  fondo.paint(ctx);

  const font = (px: number, bold = false, style = fuente.style) =>
    `${style} ${bold ? fuente.boldWeight : fuente.weight} ${Math.round(px * fuente.scale)}px ${fuente.family}`;

  const body = text.replace(/[,;:]$/, "…");
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  // Zona donde va el texto: algunos fondos dejan libre arriba o abajo para que se vea la ilustración.
  const [y0, y1] = fondo.area ?? [150, 930];
  const maxText = y1 - y0 - 110 - 160;
  let size = 62;
  let lines: string[];
  for (;;) {
    ctx.font = font(size);
    lines = wrap(ctx, `“${body}”`, 760);
    if (lines.length * size * fuente.scale * 1.45 <= maxText || size <= 28) break;
    size -= 2;
  }
  const lh = size * fuente.scale * 1.45;
  const blockH = 70 + lines.length * lh + 90;
  const top = (y0 + y1) / 2 - (blockH + 110) / 2 + 60;

  // Panel translúcido que hace legible el texto sobre cualquier fondo.
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,.08)";
  ctx.shadowBlur = 40;
  ctx.fillStyle = "rgba(255,255,255,.62)";
  roundRect(ctx, 110, top - 60, SIZE - 220, blockH + 110, 48);
  ctx.fill();
  ctx.restore();

  ctx.fillStyle = color;
  ctx.font = font(30, true, "normal");
  ctx.save();
  ctx.globalAlpha = 0.75;
  ctx.fillText("MENSAJE DEL DÍA", SIZE / 2, top + 5);
  ctx.restore();
  ctx.font = font(size);
  lines.forEach((l, i) => ctx.fillText(l, SIZE / 2, top + 70 + i * lh + lh / 2));
  ctx.font = font(40, true, "normal");
  ctx.fillText(ref, SIZE / 2, top + 70 + lines.length * lh + 50);

  // Marca de agua sobre una cinta clara para que se lea en cualquier fondo
  const markY = fondo.markTop ? 78 : SIZE - 96;
  ctx.font = font(34, false, "normal");
  const mw = ctx.measureText(`✦ ${SITE} ✦`).width + 56;
  ctx.fillStyle = "rgba(255,255,255,.72)";
  roundRect(ctx, SIZE / 2 - mw / 2, markY - 30, mw, 60, 30);
  ctx.fill();
  ctx.fillStyle = color;
  ctx.globalAlpha = 0.85;
  ctx.fillText(`✦ ${SITE} ✦`, SIZE / 2, markY);
  ctx.globalAlpha = 1;
}

export default function DailyMessage() {
  const [msg, setMsg] = useState<(typeof DAILY)[number] | null>(null);
  const [img, setImg] = useState<string | null>(null);
  const [status, setStatus] = useState("");
  const [fondo, setFondo] = useState(FONDOS[0]);
  const [fuente, setFuente] = useState(FUENTES[0]);
  const [color, setColor] = useState(COLORES[0].value);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => setMsg(todayMessage()), []);

  useEffect(() => {
    if (!msg || !canvasRef.current) return;
    let cancel = false;
    const canvas = canvasRef.current;
    const paint = () => {
      if (cancel) return;
      draw(canvas, msg.text, msg.ref, fondo, fuente, color);
      setImg(canvas.toDataURL("image/png"));
    };
    paint();
    // Cuando termina de cargar la letra elegida, se vuelve a dibujar con ella.
    // Solo la fuente principal: si la de respaldo falla, load() se rechazaría.
    const main = fuente.family.split(",")[0];
    const specs = [`${fuente.style} ${fuente.weight} 40px ${main}`, `normal ${fuente.boldWeight} 40px ${main}`];
    const waitFonts = async (tries: number) => {
      await document.fonts.ready;
      const loaded = await Promise.all(specs.map((f) => document.fonts.load(f, "Áa“").catch(() => [])));
      if (loaded.every((l) => l.length > 0)) paint();
      else if (tries > 0 && !cancel) setTimeout(() => waitFonts(tries - 1), 300);
    };
    waitFonts(15);
    return () => {
      cancel = true;
    };
  }, [msg, fondo, fuente, color]);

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
        <div className="daily-custom" aria-label="Personaliza tu imagen">
          <span className="daily-custom-title">Personaliza tu imagen</span>
          <div className="chip-row" role="radiogroup" aria-label="Fondo">
            <span className="chip-label">Fondo</span>
            {FONDOS.map((f) => (
              <button key={f.id} role="radio" aria-checked={fondo.id === f.id} title={f.label}
                className={`chip${fondo.id === f.id ? " on" : ""}`} onClick={() => setFondo(f)}>
                {f.icon ? <span className="swatch swatch-icon" style={{ background: f.swatch }}>{f.icon}</span> : <span className="swatch" style={{ background: f.swatch }} />}
                {f.label}
              </button>
            ))}
          </div>
          <div className="chip-row" role="radiogroup" aria-label="Letra">
            <span className="chip-label">Letra</span>
            {FUENTES.map((f) => (
              <button key={f.id} role="radio" aria-checked={fuente.id === f.id}
                className={`chip${fuente.id === f.id ? " on" : ""}`} onClick={() => setFuente(f)}
                style={{ fontFamily: f.family, fontStyle: f.style }}>
                {f.label}
              </button>
            ))}
          </div>
          <div className="chip-row" role="radiogroup" aria-label="Color de letra">
            <span className="chip-label">Color</span>
            {COLORES.map((c) => (
              <button key={c.id} role="radio" aria-checked={color === c.value} title={c.label}
                className={`chip${color === c.value ? " on" : ""}`} onClick={() => setColor(c.value)}>
                <span className="swatch round" style={{ background: c.value }} />
                {c.label}
              </button>
            ))}
          </div>
        </div>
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
