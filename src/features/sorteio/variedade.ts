import type { Candidato, Contexto, Pedido } from "./tipos.ts";

const MAX_POR_DECADA = 2;
const decada = (ano: number) => Math.floor(ano / 10);

// RN11: o limite de década não vale com filtro de época, movimento ou Novidades.
export function limiteDecadaAtivo(pedido: Pedido, colecaoTipo: Contexto["colecaoTipo"]): boolean {
  const temEpoca = pedido.anoDe != null || pedido.anoAte != null;
  const eMovimento = !!pedido.colecao && colecaoTipo === "movimento";
  return !temEpoca && !eMovimento && !pedido.novidades;
}

// RN11: no máximo 1 filme por diretor e 2 por década em cada sorteio.
export function cabe(escolhidos: Candidato[], filme: Candidato, limiteDecada: boolean): boolean {
  const repetePessoa = escolhidos.some((e) => e.direcao.some((d) => filme.direcao.includes(d)));
  if (repetePessoa) return false;
  if (!limiteDecada) return true;
  const naDecada = escolhidos.filter((e) => decada(e.ano) === decada(filme.ano)).length;
  return naDecada < MAX_POR_DECADA;
}
