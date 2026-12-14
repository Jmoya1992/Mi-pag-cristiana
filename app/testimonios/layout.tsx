import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Testimonios cristianos",
  description: "Historias reales de personas a las que Dios les cambió la vida. Lee testimonios y comparte el tuyo.",
  alternates: { canonical: "/testimonios" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
