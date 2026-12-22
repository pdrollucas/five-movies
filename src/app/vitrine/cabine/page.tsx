import type { Metadata } from "next";
import { Cabine } from "../../../ui/estrutura/Cabine/Cabine";
import { Generos } from "./Generos";

export const metadata: Metadata = { title: "Vitrine: Cabine", robots: { index: false, follow: false } };

export default function VitrineCabine() {
  return (
    <Cabine
      titulo={["ESCOLHA", "RÁPIDA"]}
      voltarHref="/vitrine"
      balcao={<h2>O que você quer ver?</h2>}
    >
      <Generos />
    </Cabine>
  );
}
