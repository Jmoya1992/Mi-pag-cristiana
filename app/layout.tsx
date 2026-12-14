import type { Metadata } from "next";
import Header from "@/components/Header";
import "./globals.css";

export const metadata: Metadata = {
  title: "Refugio de Vida",
  description: "Pensamientos, testimonios y experiencias con Dios.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        <Header />
        <main className="container">{children}</main>
      </body>
    </html>
  );
}
