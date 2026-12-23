import { filtrar } from "./filtros.ts";
import type { Candidato, Contexto, Pedido, RespostaSorteio } from "./tipos.ts";
import { cabe, limiteDecadaAtivo } from "./variedade.ts";

const QUANTIDADE = 5;

// Fisher-Yates com o aleatório injetado.
function embaralhar(lista: Candidato[], aleatorio: () => number): Candidato[] {
  const copia = [...lista];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(aleatorio() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

// RN01: 5 filmes diferentes, um por vez e sem reposição. Afrouxar filtros é a etapa 11.
export function sortear(catalogo: Candidato[], pedido: Pedido, ctx: Contexto): RespostaSorteio {
  const limiteDecada = limiteDecadaAtivo(pedido, ctx.colecaoTipo);
  const escolhidos: Candidato[] = [];
  for (const filme of embaralhar(filtrar(catalogo, pedido, ctx.hoje), ctx.aleatorio)) {
    if (escolhidos.length === QUANTIDADE) break;
    if (cabe(escolhidos, filme, limiteDecada)) escolhidos.push(filme);
  }
  return { filmes: escolhidos, ajustes: [], esgotado: false };
}
