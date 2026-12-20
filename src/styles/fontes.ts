import localFont from "next/font/local";

export const fonteTitulo = localFont({
  src: "./fontes/big-shoulders-display-800.woff2",
  weight: "800",
  variable: "--fonte-titulo",
  display: "swap",
});

export const fonteTexto = localFont({
  src: [
    { path: "./fontes/barlow-500.woff2", weight: "500" },
    { path: "./fontes/barlow-600.woff2", weight: "600" },
  ],
  variable: "--fonte-texto",
  display: "swap",
});
