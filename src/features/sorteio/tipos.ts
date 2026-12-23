export const HUMORES = ["feliz", "triste", "ansioso", "entediado", "cansado", "reflexivo"] as const;
export type Humor = (typeof HUMORES)[number];
export type DirecaoHumor = "manter" | "mudar";

// RN29: campos anuláveis têm texto próprio na tela; direção e elenco vazios não aparecem.
export type Filme = {
  tmdbId: number;
  titulo: string;
  ano: number;
  duracaoMin: number | null;
  direcao: string[];
  elenco: string[]; // até 3, na ordem do TMDB (RN27)
  sinopse: string | null;
  posterUrl: string | null;
  oscarMelhorFilme: number | null; // ano da cerimônia (RN28)
};

// Corpo do POST /api/sorteio. Todos os campos são opcionais (RN03).
export type Pedido = {
  colecao?: string | null;
  novidades?: boolean;
  genero?: number | null;
  anoDe?: number | null;
  anoAte?: number | null;
  duracaoMax?: number | null;
  emCartaz?: boolean;
  recentes?: boolean; // RN24, RN25: época do humor; vale mais que anoDe e anoAte
  humor?: Humor | null;
  direcao?: DirecaoHumor | null;
  excluir?: number[];
};

export type RespostaSorteio = {
  filmes: Filme[];
  ajustes: string[];
  esgotado: boolean;
};

// Filme como o sorteio o enxerga: o catálogo traz também o que os filtros precisam.
export type Candidato = Filme & {
  generos: number[];
  colecoes: string[]; // slugs
  lancamento: string; // ISO; data do Brasil, ou a original se faltar (RN21)
  emCartaz: boolean;
  notaMedia: number;
  palavrasChave: number[];
};

// Linhas de humor_peso e humor_limite de um par humor + direção. Peso negativo = gênero que destoa.
export type RegraHumor = {
  generos: Record<number, number>;
  palavrasChave: Record<number, number>;
  duracaoMax: number | null;
};

export type Contexto = {
  hoje: Date;
  colecaoTipo?: "movimento" | "premio"; // tipo de pedido.colecao; só vale quando ela existe
  regraHumor?: RegraHumor; // a de pedido.humor + pedido.direcao; só vale quando eles existem
  aleatorio: () => number; // [0, 1), injetado para testar
};
