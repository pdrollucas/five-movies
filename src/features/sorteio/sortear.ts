import { afrouxar, avisoPoucosFilmes, QUANTIDADE } from "./afrouxar.ts";
import { filtrar } from "./filtros.ts";
import { peso } from "./pontuar.ts";
import { resolverPedido } from "./resolver.ts";
import type { Candidato, Contexto, Pedido, RespostaSorteio } from "./tipos.ts";
import { cabe, limiteDecadaAtivo } from "./variedade.ts";

type Ponderado = { filme: Candidato; peso: number };

// Tira um filme ao acaso, com chance proporcional ao peso, e o remove da lista.
function tirar(lista: Ponderado[], total: number, aleatorio: () => number): Ponderado {
  let alvo = aleatorio() * total;
  let i = 0;
  while (i < lista.length - 1 && alvo >= lista[i].peso) alvo -= lista[i++].peso;
  return lista.splice(i, 1)[0];
}

// RN01: 5 filmes diferentes, um por vez e sem reposição (algoritmo, passo 5).
export function sortear(catalogo: Candidato[], pedidoOriginal: Pedido, ctx: Contexto): RespostaSorteio {
  const pedido = resolverPedido(pedidoOriginal, ctx.regraHumor, ctx.hoje);
  const limiteDecada = limiteDecadaAtivo(pedido, ctx.colecaoTipo);
  const { filtrados, ajustes } = afrouxar(catalogo, pedido, ctx.hoje); // RN08, RN09, RN10
  const restantes = filtrados.map((filme) => ({ filme, peso: peso(filme, ctx.regraHumor) }));
  let total = restantes.reduce((soma, p) => soma + p.peso, 0);
  const escolhidos: Candidato[] = [];
  const recusados: Candidato[] = [];
  while (escolhidos.length < QUANTIDADE && restantes.length > 0) {
    const tirado = tirar(restantes, total, ctx.aleatorio);
    total -= tirado.peso;
    (cabe(escolhidos, tirado.filme, limiteDecada) ? escolhidos : recusados).push(tirado.filme);
  }
  // RN12: a variedade cede antes dos filtros, na ordem em que os recusados saíram.
  escolhidos.push(...recusados.slice(0, QUANTIDADE - escolhidos.length));
  // RN07: sobrou nada, mas o pedido sem os já sorteados teria filmes.
  const esgotado =
    escolhidos.length === 0 && filtrar(catalogo, { ...pedido, excluir: [] }, ctx.hoje).length > 0;
  if (escolhidos.length > 0 && escolhidos.length < QUANTIDADE) {
    ajustes.push(avisoPoucosFilmes(escolhidos.length)); // RN10
  }
  return { filmes: escolhidos, ajustes, esgotado };
}
