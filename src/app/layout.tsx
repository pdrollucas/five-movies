import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Cinco Filmes",
  description: "Sorteie 5 filmes, sem login e de graça.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
