import type { Candidato, RegraHumor } from "./tipos.ts";

// Propostas: nota 5 ou menos vale 0, cada ponto acima soma 0,5, até 2.
const NOTA_SEM_QUALIDADE = 5;
const PONTOS_POR_NOTA = 0.5;
const QUALIDADE_MAX = 2;
// T maior deixa o sorteio mais aleatório; T menor favorece os mais bem pontuados.
const TEMPERATURA = 2;

export function qualidade(nota: number): number {
  const pontos = (nota - NOTA_SEM_QUALIDADE) * PONTOS_POR_NOTA;
  return Math.min(QUALIDADE_MAX, Math.max(0, pontos));
}

const somar = (ids: number[], pesos: Record<number, number>) =>
  ids.reduce((total, id) => total + (pesos[id] ?? 0), 0);

// RN17: o humor só soma ou tira pontos; não elimina filmes.
export function pontosHumor(filme: Candidato, regra?: RegraHumor): number {
  if (!regra) return 0;
  return somar(filme.generos, regra.generos) + somar(filme.palavrasChave, regra.palavrasChave);
}

// Algoritmo do sorteio, passos 3 e 4: pontos = humor + qualidade; peso = exp(pontos / T).
export function peso(filme: Candidato, regra?: RegraHumor): number {
  return Math.exp((pontosHumor(filme, regra) + qualidade(filme.notaMedia)) / TEMPERATURA);
}
