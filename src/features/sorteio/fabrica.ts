import type { Candidato } from "./tipos.ts";

// Só para testes: monta um candidato válido, sobrescrevendo o que importa.
export const candidato = (tmdbId: number, extra: Partial<Candidato> = {}): Candidato => ({
  tmdbId,
  titulo: `Filme ${tmdbId}`,
  ano: 2001,
  duracaoMin: 100,
  direcao: [`Diretor ${tmdbId}`],
  elenco: [],
  sinopse: null,
  posterUrl: null,
  oscarMelhorFilme: null,
  generos: [35],
  colecoes: [],
  lancamento: "2001-05-01",
  emCartaz: false,
  ...extra,
});
