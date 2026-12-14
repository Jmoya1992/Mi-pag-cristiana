import type { Metadata } from "next";
import Header from "@/components/Header";
import ThoughtModal from "@/components/ThoughtModal";
import VozDeDios from "@/components/VozDeDios";
import "./globals.css";

export const metadata: Metadata = {
  title: "Refugio de Vida",
  description: "Pensamientos, testimonios y experiencias con Dios.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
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
