/* Ilustraciones de paz hechas en SVG (originales del sitio, sin derechos de terceros). */
type Palette = {
  sky: [string, string];
  sun: string;
  hills: [string, string, string];
  water?: string;
  stars?: boolean;
  path?: boolean;
  sunY?: number;
};

const SCENES: Record<string, Palette> = {
  amanecer: { sky: ["#f9d9b8", "#fdf3e4"], sun: "#ffe2a8", hills: ["#c9d8c5", "#a9c3a8", "#87ab8a"] },
  "cielo-dorado": { sky: ["#f6c98b", "#fff1d6"], sun: "#fff4c9", hills: ["#e9c9a0", "#d9ad7f", "#c08f63"], sunY: 80 },
  camino: { sky: ["#bcd8f1", "#eef5fb"], sun: "#fff3d0", hills: ["#cfe3c0", "#acd09a", "#8bbb7c"], path: true },
  lago: { sky: ["#c7dcf2", "#f4f8fc"], sun: "#fff6dd", hills: ["#b9cbe0", "#9fb6cf", "#8aa3bd"], water: "#cfe0f0" },
  jardin: { sky: ["#d8ecf7", "#f7fbf2"], sun: "#fff7d6", hills: ["#d4e8c4", "#b5d6a0", "#97c283"] },
  "noche-estrellada": { sky: ["#23395b", "#5b7aa6"], sun: "#f4f1de", hills: ["#3d5a80", "#2f4a6b", "#1f3550"], stars: true },
  "amanecer-mar": { sky: ["#f3c6b3", "#fbe9dc"], sun: "#ffe6c2", hills: ["#e2c7c0", "#cfb0aa", "#b99a96"], water: "#e9d3cc", sunY: 120 },
  montanas: { sky: ["#b8d4ee", "#eaf3fb"], sun: "#fffbe8", hills: ["#c8d6e6", "#a7bbd3", "#8aa1bf"] },
  pradera: { sky: ["#cfe6f5", "#fbfaf0"], sun: "#fff3c4", hills: ["#e3efc9", "#c9e2a7", "#acd18a"] },
};

export default function PeaceScene({ scene, className }: { scene: string; className?: string }) {
  const p = SCENES[scene] ?? SCENES.amanecer;
  const id = `s-${scene}`;
  const sunY = p.sunY ?? 100;
  const mountains = scene === "montanas";
  return (
    <svg className={className} viewBox="0 0 400 220" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Paisaje de paz">
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={p.sky[0]} />
          <stop offset="1" stopColor={p.sky[1]} />
        </linearGradient>
        <radialGradient id={`${id}-glow`}>
          <stop offset="0" stopColor={p.sun} stopOpacity=".9" />
          <stop offset="1" stopColor={p.sun} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="220" fill={`url(#${id}-sky)`} />
      {p.stars &&
        [[40, 30], [90, 60], [150, 25], [220, 50], [280, 20], [330, 65], [370, 35], [120, 90], [260, 95]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={i % 3 === 0 ? 1.6 : 1} fill="#fff" opacity=".85" />
        ))}
      <circle cx="270" cy={sunY} r="90" fill={`url(#${id}-glow)`} />
      <circle cx="270" cy={sunY} r={p.stars ? 16 : 26} fill={p.sun} />
      <g fill="#fff" opacity={p.stars ? 0.15 : 0.75}>
        <ellipse cx="80" cy="55" rx="46" ry="12" />
        <ellipse cx="105" cy="48" rx="26" ry="12" />
        <ellipse cx="330" cy="140" rx="38" ry="9" />
      </g>
      {mountains ? (
        <>
          <path d="M0 160 L70 80 L130 140 L200 60 L280 150 L340 95 L400 140 V220 H0Z" fill={p.hills[0]} />
          <path d="M185 75 L200 60 L215 76 L206 72 L200 78 L193 72Z" fill="#fff" opacity=".8" />
          <path d="M0 185 C80 150 160 170 230 160 C300 150 350 165 400 155 V220 H0Z" fill={p.hills[1]} />
        </>
      ) : (
        <>
          <path d="M0 150 C70 120 140 135 200 140 C270 146 330 118 400 130 V220 H0Z" fill={p.hills[0]} />
          <path d="M0 170 C90 145 170 160 240 165 C310 170 360 150 400 158 V220 H0Z" fill={p.hills[1]} />
        </>
      )}
      {p.water ? (
        <>
          <rect y="180" width="400" height="40" fill={p.water} />
          <g stroke="#fff" strokeWidth="1.5" opacity=".7" strokeLinecap="round">
            <line x1="250" y1="190" x2="290" y2="190" />
            <line x1="240" y1="200" x2="300" y2="200" />
            <line x1="258" y1="210" x2="282" y2="210" />
          </g>
        </>
      ) : (
        <path d="M0 192 C100 175 200 190 280 185 C340 181 380 178 400 182 V220 H0Z" fill={p.hills[2]} />
      )}
      {p.path && <path d="M190 220 C200 200 230 190 215 175 C205 166 225 158 240 152 L244 153 C232 160 216 167 226 177 C242 192 216 205 214 220Z" fill="#f4ead3" opacity=".9" />}
      <g fill="none" stroke={p.stars ? "#dfe8f5" : "#6b7f93"} strokeWidth="1.4" strokeLinecap="round" opacity=".7">
        <path d="M120 80 q5 -5 10 0 q5 -5 10 0" />
        <path d="M150 95 q4 -4 8 0 q4 -4 8 0" />
      </g>
    </svg>
  );
}
