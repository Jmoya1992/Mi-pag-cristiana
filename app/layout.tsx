import type { Metadata, Viewport } from "next";
import { Montserrat, Nunito_Sans } from "next/font/google";
import Header from "@/components/Header";
import ThoughtModal from "@/components/ThoughtModal";
import VozDeDios from "@/components/VozDeDios";
import { GOOGLE_VERIFICATION, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/sitio";
import "./globals.css";

const titulos = Montserrat({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--font-title" });
const texto = Nunito_Sans({ subsets: ["latin"], weight: ["400", "600", "700", "800"], style: ["normal", "italic"], variable: "--font-text" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${SITE_NAME} · Red social cristiana`, template: `%s · ${SITE_NAME}` },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: [
    "red social cristiana", "testimonios cristianos", "pensamientos cristianos", "Biblia Reina-Valera",
    "versículos", "consejería bíblica", "juegos cristianos", "mensaje del día", "Refugio de Vida",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: "/",
    siteName: SITE_NAME,
    title: `${SITE_NAME} · Red social cristiana`,
    description: SITE_DESCRIPTION,
  },
  twitter: { card: "summary_large_image", title: SITE_NAME, description: SITE_DESCRIPTION },
  robots: { index: true, follow: true },
  ...(GOOGLE_VERIFICATION ? { verification: { google: GOOGLE_VERIFICATION } } : {}),
};

export const viewport: Viewport = { themeColor: "#0b3fe0" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${titulos.variable} ${texto.variable}`}>
      <body>
        <div className="sky" aria-hidden="true">
          <span className="sun" />
          <span className="bg-cloud c1" />
          <span className="bg-cloud c2" />
          <span className="bg-cloud c3" />
          <span className="bg-cloud c4" />
        </div>
        <Header />
        <main className="container">{children}</main>
        <VozDeDios />
        <ThoughtModal />
      </body>
    </html>
  );
}
