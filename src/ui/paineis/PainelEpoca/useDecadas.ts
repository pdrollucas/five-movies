import { useState } from "react";

export type Epoca =
  | { modo: "qualquer" | "recentes" | "cartaz" }
  | { modo: "decadas"; de: number; ate: number };

export const DECADAS = Array.from({ length: 12 }, (_, i) => 1910 + i * 10);

/** Uma década vai do ano 0 ao 9: 1960 termina em 1969. */
export const ultimoAno = (decada: number) => decada + 9;

export function textoEpoca(e: Epoca) {
  if (e.modo === "decadas") return `${e.de} a ${ultimoAno(e.ate)}`;
  return { qualquer: "Qualquer", recentes: "Recentes", cartaz: "Em cartaz" }[e.modo];
}

export function rotuloUsar(e: Epoca) {
  const texto = textoEpoca(e).toUpperCase();
  if (e.modo === "decadas") return `USAR DE ${texto}`;
  return e.modo === "qualquer" ? "USAR QUALQUER ÉPOCA" : `USAR FILMES ${texto}`;
}

// Rascunho da época: só vale para quem abriu o painel depois de "Usar".
// Toque em década: o 1º define uma, o 2º estende o período, o 3º recomeça.
export function useDecadas(inicial: Epoca) {
  // estendendo: já houve o 1º toque, o próximo completa o período.
  const [{ epoca, estendendo }, setEstado] = useState({ epoca: inicial, estendendo: false });

  function tocarDecada(ano: number) {
    if (epoca.modo === "decadas" && estendendo) {
      setEstado({ epoca: { modo: "decadas", de: Math.min(epoca.de, ano), ate: Math.max(epoca.ate, ano) }, estendendo: false });
    } else {
      setEstado({ epoca: { modo: "decadas", de: ano, ate: ano }, estendendo: true });
    }
  }

  function escolherModo(modo: "qualquer" | "recentes" | "cartaz") {
    setEstado({ epoca: { modo }, estendendo: false });
  }

  return { epoca, tocarDecada, escolherModo };
}
