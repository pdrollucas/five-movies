import { afrouxar, avisoPoucosFilmes, QUANTIDADE } from "./afrouxar.ts";
import { filtrar } from "./filtros.ts";
import type { Candidato, Contexto, Pedido, RespostaSorteio } from "./tipos.ts";
import { cabe, limiteDecadaAtivo } from "./variedade.ts";

// Fisher-Yates com o aleatório injetado.
function embaralhar(lista: Candidato[], aleatorio: () => number): Candidato[] {
  const copia = [...lista];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(aleatorio() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

// RN01: 5 filmes diferentes, um por vez e sem reposição.
export function sortear(catalogo: Candidato[], pedido: Pedido, ctx: Contexto): RespostaSorteio {
  const limiteDecada = limiteDecadaAtivo(pedido, ctx.colecaoTipo);
  const { filtrados, ajustes } = afrouxar(catalogo, pedido, ctx.hoje); // RN08, RN09, RN10
  const ordem = embaralhar(filtrados, ctx.aleatorio);
  const escolhidos: Candidato[] = [];
  for (const filme of ordem) {
    if (escolhidos.length === QUANTIDADE) break;
    if (cabe(escolhidos, filme, limiteDecada)) escolhidos.push(filme);
  }
  // RN12: a variedade cede antes dos filtros.
  for (const filme of ordem) {
    if (escolhidos.length === QUANTIDADE) break;
    if (!escolhidos.includes(filme)) escolhidos.push(filme);
  }
  // RN07: sobrou nada, mas o pedido sem os já sorteados teria filmes.
  const esgotado =
    escolhidos.length === 0 && filtrar(catalogo, { ...pedido, excluir: [] }, ctx.hoje).length > 0;
  if (escolhidos.length > 0 && escolhidos.length < QUANTIDADE) {
    ajustes.push(avisoPoucosFilmes(escolhidos.length)); // RN10
  }
  return { filmes: escolhidos, ajustes, esgotado };
}
