/** Fondos cristianos dibujados a mano en el lienzo (ilustraciones propias, sin derechos de terceros). */
type Ctx = CanvasRenderingContext2D;
const S = 1080;

export type FondoCristiano = {
  id: string;
  label: string;
  icon: string;
  swatch: string;
  /** Pone la marca de agua arriba cuando la ilustración ocupa la parte de abajo. */
  markTop?: boolean;
  /** Franja vertical [desde, hasta] donde va el texto, para no tapar la ilustración. */
  area?: [number, number];
  paint: (ctx: Ctx) => void;
};

function grad(ctx: Ctx, stops: [number, string][], x0 = 0, y0 = 0, x1 = 0, y1 = S) {
  const g = ctx.createLinearGradient(x0, y0, x1, y1);
  stops.forEach(([o, c]) => g.addColorStop(o, c));
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, S, S);
}

function glow(ctx: Ctx, x: number, y: number, r: number, rgb: string, a = 0.9) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, `rgba(${rgb},${a})`);
  g.addColorStop(0.4, `rgba(${rgb},${a * 0.45})`);
  g.addColorStop(1, `rgba(${rgb},0)`);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, S, S);
}

function rays(ctx: Ctx, x: number, y: number, n: number, color: string, from = 0, to = Math.PI * 2, w = 0.05) {
  ctx.save();
  ctx.fillStyle = color;
  for (let i = 0; i < n; i++) {
    const a = from + ((to - from) * (i + 0.5)) / n;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + Math.cos(a - w) * 1700, y + Math.sin(a - w) * 1700);
    ctx.lineTo(x + Math.cos(a + w) * 1700, y + Math.sin(a + w) * 1700);
    ctx.fill();
  }
  ctx.restore();
}

function cloud(ctx: Ctx, x: number, y: number, s: number, color = "#fff", alpha = 0.9) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, y, 130 * s, 40 * s, 0, 0, Math.PI * 2);
  ctx.arc(x - 50 * s, y - 25 * s, 48 * s, 0, Math.PI * 2);
  ctx.arc(x + 25 * s, y - 40 * s, 62 * s, 0, Math.PI * 2);
  ctx.arc(x + 85 * s, y - 12 * s, 38 * s, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function ridge(ctx: Ctx, base: number, amp: number, freq: number, phase: number, color: string) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(0, S);
  for (let x = 0; x <= S; x += 12) {
    const y = base - Math.abs(Math.sin(x / freq + phase)) * amp - Math.sin(x / (freq * 0.37) + phase * 2) * amp * 0.25;
    ctx.lineTo(x, y);
  }
  ctx.lineTo(S, S);
  ctx.fill();
}

function cross(ctx: Ctx, x: number, baseY: number, h: number, color: string) {
  const w = h * 0.1;
  ctx.fillStyle = color;
  ctx.fillRect(x - w / 2, baseY - h, w, h);
  ctx.fillRect(x - h * 0.32, baseY - h * 0.74, h * 0.64, w);
}

function dove(ctx: Ctx, x: number, y: number, s: number) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.fillStyle = "#ffffff";
  ctx.strokeStyle = "rgba(70,90,130,.45)";
  ctx.lineWidth = 3;
  ctx.lineJoin = "round";
  // ala trasera
  ctx.beginPath();
  ctx.moveTo(-5, -12);
  ctx.bezierCurveTo(-70, -95, -10, -150, 30, -135);
  ctx.bezierCurveTo(10, -90, 20, -45, 25, -12);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  // cola
  ctx.beginPath();
  ctx.moveTo(-55, 0);
  ctx.lineTo(-125, -28);
  ctx.lineTo(-112, 4);
  ctx.lineTo(-128, 34);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  // cuerpo y cabeza
  ctx.beginPath();
  ctx.ellipse(0, 0, 72, 27, -0.12, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(70, -18, 21, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  // ala delantera
  ctx.beginPath();
  ctx.moveTo(10, -8);
  ctx.bezierCurveTo(10, -120, 95, -160, 130, -140);
  ctx.bezierCurveTo(95, -105, 80, -50, 45, -6);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  // pico y ojo
  ctx.fillStyle = "#e9a93b";
  ctx.beginPath();
  ctx.moveTo(89, -22);
  ctx.lineTo(110, -15);
  ctx.lineTo(89, -10);
  ctx.fill();
  ctx.fillStyle = "#34405a";
  ctx.beginPath();
  ctx.arc(76, -22, 3.5, 0, Math.PI * 2);
  ctx.fill();
  // ramita de olivo
  ctx.strokeStyle = "#5f7d3a";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(104, -14);
  ctx.quadraticCurveTo(130, 10, 150, 30);
  ctx.stroke();
  ctx.fillStyle = "#7fa04c";
  for (const [lx, ly, r] of [[118, -2, 0.9], [130, 14, -0.5], [140, 20, 0.8], [148, 34, -0.3]] as const) {
    ctx.beginPath();
    ctx.ellipse(lx, ly, 13, 5, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function openBible(ctx: Ctx, cx: number, by: number) {
  ctx.save();
  ctx.fillStyle = "#7a2e2e";
  ctx.beginPath();
  ctx.moveTo(cx, by + 18);
  ctx.quadraticCurveTo(cx - 170, by - 20, cx - 330, by + 8);
  ctx.lineTo(cx - 330, by - 92);
  ctx.lineTo(cx + 330, by - 92);
  ctx.lineTo(cx + 330, by + 8);
  ctx.quadraticCurveTo(cx + 170, by - 20, cx, by + 18);
  ctx.fill();
  for (const dir of [-1, 1]) {
    ctx.fillStyle = "#fffaf0";
    ctx.strokeStyle = "#c29b5a";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx, by);
    ctx.quadraticCurveTo(cx + dir * 160, by - 40, cx + dir * 312, by - 8);
    ctx.lineTo(cx + dir * 312, by - 118);
    ctx.quadraticCurveTo(cx + dir * 160, by - 150, cx, by - 108);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = "rgba(120,100,70,.35)";
    ctx.lineWidth = 2;
    for (let i = 0; i < 6; i++) {
      const y = by - 102 + i * 15;
      ctx.beginPath();
      ctx.moveTo(cx + dir * 30, y + 2);
      ctx.quadraticCurveTo(cx + dir * 160, y - 30, cx + dir * 285, y + 4);
      ctx.stroke();
    }
  }
  ctx.fillStyle = "#c9302c";
  ctx.fillRect(cx - 4, by - 108, 8, 150);
  ctx.restore();
}

function lamp(ctx: Ctx, cx: number, by: number) {
  glow(ctx, cx + 95, by - 95, 420, "255,214,120", 0.85);
  ctx.save();
  const g = ctx.createLinearGradient(0, by - 70, 0, by + 30);
  g.addColorStop(0, "#d9a441");
  g.addColorStop(1, "#8a5a1c");
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.ellipse(cx, by - 20, 120, 48, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(cx + 70, by - 50);
  ctx.quadraticCurveTo(cx + 120, by - 55, cx + 112, by - 62);
  ctx.lineTo(cx + 108, by - 42);
  ctx.quadraticCurveTo(cx + 90, by - 10, cx + 60, by - 5);
  ctx.fill();
  ctx.strokeStyle = "#8a5a1c";
  ctx.lineWidth = 14;
  ctx.beginPath();
  ctx.arc(cx - 128, by - 22, 26, Math.PI * 0.5, Math.PI * 1.5);
  ctx.stroke();
  ctx.fillStyle = "#5e3c12";
  ctx.beginPath();
  ctx.ellipse(cx, by - 58, 32, 9, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#7a4c17";
  ctx.fillRect(cx - 70, by + 22, 140, 16);
  // llama
  const fx = cx + 112;
  const fy = by - 66;
  const f = ctx.createRadialGradient(fx, fy - 20, 2, fx, fy - 20, 60);
  f.addColorStop(0, "#fffbe6");
  f.addColorStop(0.45, "#ffcf4a");
  f.addColorStop(1, "#ff7a1a");
  ctx.fillStyle = f;
  ctx.beginPath();
  ctx.moveTo(fx, fy);
  ctx.bezierCurveTo(fx - 30, fy - 20, fx - 12, fy - 60, fx + 2, fy - 95);
  ctx.bezierCurveTo(fx + 14, fy - 60, fx + 32, fy - 22, fx, fy);
  ctx.fill();
  ctx.restore();
}

function crown(ctx: Ctx, cx: number, cy: number, s: number) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(s, s);
  const g = ctx.createLinearGradient(0, -80, 0, 60);
  g.addColorStop(0, "#ffe58a");
  g.addColorStop(0.5, "#f2b81c");
  g.addColorStop(1, "#b9800a");
  ctx.fillStyle = g;
  ctx.strokeStyle = "#8a5d05";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-150, 40);
  ctx.lineTo(-165, -60);
  ctx.lineTo(-90, -5);
  ctx.lineTo(-45, -85);
  ctx.lineTo(0, -10);
  ctx.lineTo(45, -85);
  ctx.lineTo(90, -5);
  ctx.lineTo(165, -60);
  ctx.lineTo(150, 40);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillRect(-152, 40, 304, 32);
  ctx.strokeRect(-152, 40, 304, 32);
  for (const [x, y, r] of [[-165, -66, 11], [-45, -92, 11], [45, -92, 11], [165, -66, 11]] as const) {
    ctx.fillStyle = "#fff3c4";
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }
  for (const [x, c] of [[-90, "#c0262d"], [0, "#1f5fd1"], [90, "#1d8a4a"]] as const) {
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.ellipse(x, 56, 15, 11, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function wheat(ctx: Ctx, x: number, baseY: number, h: number, lean: number) {
  const topX = x + lean;
  const topY = baseY - h;
  ctx.strokeStyle = "#b8862b";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(x, baseY);
  ctx.quadraticCurveTo(x + lean * 0.2, baseY - h * 0.6, topX, topY);
  ctx.stroke();
  ctx.fillStyle = "#d9a53a";
  const dx = lean / h;
  for (let i = 0; i < 9; i++) {
    const t = i * 13;
    const px = topX - dx * t;
    const py = topY + t;
    for (const side of [-1, 1]) {
      ctx.beginPath();
      ctx.ellipse(px + side * 8, py + 4, 6, 14, side * 0.5 + dx, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.strokeStyle = "rgba(185,134,43,.8)";
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 5; i++) {
    ctx.beginPath();
    ctx.moveTo(topX - dx * i * 22, topY + i * 22);
    ctx.lineTo(topX - dx * i * 22 + (i % 2 ? 20 : -20), topY + i * 22 - 40);
    ctx.stroke();
  }
}

function stainedGlass(ctx: Ctx) {
  const colors = ["#c0392b", "#2e6fd8", "#f1c40f", "#27ae60", "#8e44ad", "#e67e22", "#16a1b8"];
  const cx = S / 2;
  const cy = S / 2;
  const rings = [0, 120, 260, 420, 600, 800];
  for (let r = 0; r < rings.length - 1; r++) {
    const n = r === 0 ? 1 : 8 * r;
    for (let i = 0; i < n; i++) {
      const a0 = (i / n) * Math.PI * 2 + r * 0.2;
      const a1 = ((i + 1) / n) * Math.PI * 2 + r * 0.2;
      ctx.fillStyle = colors[(i * 3 + r * 2) % colors.length];
      ctx.beginPath();
      if (r === 0) ctx.arc(cx, cy, rings[1], 0, Math.PI * 2);
      else {
        ctx.arc(cx, cy, rings[r + 1], a0, a1);
        ctx.arc(cx, cy, rings[r], a1, a0, true);
      }
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "#2b2b38";
      ctx.lineWidth = 7;
      ctx.stroke();
    }
  }
  ctx.fillStyle = "rgba(255,255,255,.38)";
  ctx.fillRect(0, 0, S, S);
  glow(ctx, cx, cy, 700, "255,255,240", 0.35);
}

export const FONDOS_CRISTIANOS: FondoCristiano[] = [
  {
    id: "cruz",
    area: [140, 690],
    label: "Cruz al amanecer",
    icon: "✝️",
    swatch: "linear-gradient(#ffcf91,#fff0de)",
    markTop: true,
    paint: (ctx) => {
      grad(ctx, [[0, "#ffd9a3"], [0.55, "#ffeedb"], [1, "#f6c9a4"]]);
      rays(ctx, 540, 860, 18, "rgba(255,255,255,.22)", Math.PI, Math.PI * 2);
      glow(ctx, 540, 860, 520, "255,232,170");
      ridge(ctx, 960, 60, 300, 1.3, "rgba(170,110,90,.45)");
      ctx.fillStyle = "#6b3f3a";
      ctx.beginPath();
      ctx.moveTo(0, S);
      ctx.quadraticCurveTo(540, 860, S, S);
      ctx.fill();
      cross(ctx, 540, 930, 250, "#5a2f2b");
      cross(ctx, 380, 985, 140, "#6b3a35");
      cross(ctx, 700, 985, 140, "#6b3a35");
    },
  },
  {
    id: "paloma",
    area: [250, 930],
    label: "Paloma",
    icon: "🕊️",
    swatch: "linear-gradient(#d6ebff,#ffffff)",
    paint: (ctx) => {
      grad(ctx, [[0, "#cfe6fb"], [0.6, "#eef7ff"], [1, "#ffffff"]]);
      rays(ctx, 540, 140, 22, "rgba(255,255,255,.4)");
      glow(ctx, 540, 140, 430, "255,250,220");
      dove(ctx, 530, 175, 1.05);
      cloud(ctx, 160, 960, 1.1);
      cloud(ctx, 900, 990, 1.3);
    },
  },
  {
    id: "biblia",
    area: [140, 870],
    label: "Biblia abierta",
    icon: "📖",
    swatch: "linear-gradient(#f6e7c8,#fffaf0)",
    markTop: true,
    paint: (ctx) => {
      grad(ctx, [[0, "#fff6e3"], [1, "#efd9b0"]]);
      rays(ctx, 540, 930, 16, "rgba(255,236,170,.35)", Math.PI, Math.PI * 2, 0.06);
      glow(ctx, 540, 900, 520, "255,240,190");
      openBible(ctx, 540, 1040);
    },
  },
  {
    id: "luz",
    label: "Luz entre nubes",
    icon: "☁️",
    swatch: "linear-gradient(#fff3cf,#b9d4ef)",
    paint: (ctx) => {
      grad(ctx, [[0, "#fff4d6"], [0.5, "#dbe8f5"], [1, "#a9c7e6"]]);
      rays(ctx, 540, -60, 20, "rgba(255,246,210,.45)", 0, Math.PI, 0.045);
      glow(ctx, 540, -40, 640, "255,246,205");
      cloud(ctx, 120, 120, 1.4, "#ffffff", 0.95);
      cloud(ctx, 960, 150, 1.3, "#ffffff", 0.95);
      cloud(ctx, 200, 980, 1.6, "#f4f8fd", 0.95);
      cloud(ctx, 880, 1000, 1.8, "#f4f8fd", 0.95);
    },
  },
  {
    id: "montanas",
    label: "Montañas",
    icon: "⛰️",
    swatch: "linear-gradient(#e3f0ff,#7ea6cf)",
    paint: (ctx) => {
      grad(ctx, [[0, "#d9ecff"], [0.6, "#f2f8ff"], [1, "#e8f1fa"]]);
      glow(ctx, 800, 220, 360, "255,244,200");
      ridge(ctx, 900, 200, 160, 0.4, "rgba(140,170,210,.6)");
      ridge(ctx, 960, 150, 120, 2.1, "rgba(95,130,180,.7)");
      ridge(ctx, 1030, 90, 90, 0.9, "rgba(60,95,145,.85)");
    },
  },
  {
    id: "trigal",
    label: "Trigal",
    icon: "🌾",
    swatch: "linear-gradient(#fff0c2,#e8c26a)",
    paint: (ctx) => {
      grad(ctx, [[0, "#fff1c9"], [0.6, "#fff8e4"], [1, "#f3d58e"]]);
      glow(ctx, 540, 80, 460, "255,236,170");
      for (let x = -20; x <= S + 20; x += 34) {
        const h = 150 + ((x * 37) % 70);
        wheat(ctx, x, S + 10, h, ((x * 13) % 40) - 20);
      }
    },
  },
  {
    id: "lampara",
    area: [140, 830],
    label: "Lámpara",
    icon: "🪔",
    swatch: "linear-gradient(#fbe7c0,#fff8ea)",
    markTop: true,
    paint: (ctx) => {
      grad(ctx, [[0, "#fff8ea"], [1, "#f3dcb2"]]);
      lamp(ctx, 520, 1010);
    },
  },
  {
    id: "corona",
    area: [240, 930],
    label: "Corona",
    icon: "👑",
    swatch: "linear-gradient(#e9dcff,#fff6dc)",
    paint: (ctx) => {
      grad(ctx, [[0, "#e7dcfb"], [0.55, "#f8f2ff"], [1, "#fff3d6"]]);
      rays(ctx, 540, 120, 24, "rgba(255,226,140,.25)");
      glow(ctx, 540, 120, 380, "255,232,160");
      crown(ctx, 540, 140, 0.95);
    },
  },
  {
    id: "vitral",
    label: "Vitral",
    icon: "🪟",
    swatch: "conic-gradient(#c0392b,#2e6fd8,#f1c40f,#27ae60,#8e44ad,#c0392b)",
    paint: (ctx) => stainedGlass(ctx),
  },
];
