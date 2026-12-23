import type { Metadata } from "next";
import { EscolhaRapida } from "./EscolhaRapida";

export const metadata: Metadata = { title: "Escolha rápida · Cinco Filmes" };

export default function Pagina() {
  return <EscolhaRapida />;
}
