import { Cormorant_Garamond, Dancing_Script, Lora, Montserrat, Playfair_Display } from "next/font/google";

// Fuentes para la imagen del mensaje del día (se descargan solo cuando se dibujan).
const lora = Lora({ subsets: ["latin"], weight: ["400", "700"], style: ["normal", "italic"], preload: false });
const playfair = Playfair_Display({ subsets: ["latin"], weight: ["400", "700"], style: ["normal", "italic"], preload: false });
const dancing = Dancing_Script({ subsets: ["latin"], weight: ["500", "700"], preload: false });
const montserrat = Montserrat({ subsets: ["latin"], weight: ["500", "700"], preload: false });
const cormorant = Cormorant_Garamond({ subsets: ["latin"], weight: ["500", "700"], style: ["normal", "italic"], preload: false });

export type FuenteImagen = {
  id: string;
  label: string;
  family: string;
  style: "normal" | "italic";
  weight: number;
  boldWeight: number;
  /** Ajuste de tamaño para que todas se vean parecidas. */
  scale: number;
};

export const FUENTES: FuenteImagen[] = [
  { id: "clasica", label: "Clásica", family: lora.style.fontFamily, style: "italic", weight: 400, boldWeight: 700, scale: 1 },
  { id: "elegante", label: "Elegante", family: playfair.style.fontFamily, style: "italic", weight: 400, boldWeight: 700, scale: 1 },
  { id: "manuscrita", label: "Manuscrita", family: dancing.style.fontFamily, style: "normal", weight: 500, boldWeight: 700, scale: 1.2 },
  { id: "moderna", label: "Moderna", family: montserrat.style.fontFamily, style: "normal", weight: 500, boldWeight: 700, scale: 0.88 },
  { id: "serena", label: "Serena", family: cormorant.style.fontFamily, style: "italic", weight: 500, boldWeight: 700, scale: 1.12 },
];
