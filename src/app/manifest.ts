import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Cinco Filmes",
    short_name: "Cinco Filmes",
    description: "Sorteie 5 filmes, sem login e de graça.",
    lang: "pt-BR",
    start_url: "/",
    display: "standalone",
    background_color: "#0f4650",
    theme_color: "#0f4650",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
