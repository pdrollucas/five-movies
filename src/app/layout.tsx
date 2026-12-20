import type { Metadata, Viewport } from "next";
import { fonteTexto, fonteTitulo } from "../styles/fontes";
import "./globals.css";

// O domínio final entra no passo 32; até lá, a Vercel informa o endereço e o build não depende de variável.
const site = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(site),
  title: "Cinco Filmes",
  description: "Sorteie 5 filmes, sem login e de graça.",
  openGraph: { title: "Cinco Filmes", siteName: "Cinco Filmes", locale: "pt_BR", type: "website" },
};

export const viewport: Viewport = { themeColor: "#0f4650" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${fonteTitulo.variable} ${fonteTexto.variable}`}>
      <body>{children}</body>
    </html>
  );
}
