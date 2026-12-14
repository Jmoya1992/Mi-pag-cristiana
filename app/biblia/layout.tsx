import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "La voz de Dios · Biblia Reina-Valera 1909",
  description: "Lee la Biblia completa en línea, gratis: los 66 libros de la Reina-Valera 1909, capítulo por capítulo.",
  alternates: { canonical: "/biblia" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
