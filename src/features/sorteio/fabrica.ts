import type { Candidato, RegraHumor } from "./tipos.ts";

// Só para testes: regra de humor sem pesos nem limite, sobrescrevendo o que importa.
export const regra = (extra: Partial<RegraHumor> = {}): RegraHumor => ({
  generos: {},
  palavrasChave: {},
  duracaoMax: null,
  ...extra,
});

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
  notaMedia: 7,
  palavrasChave: [],
  ...extra,
});
