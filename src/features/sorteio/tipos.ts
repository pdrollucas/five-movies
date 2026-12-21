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
  humor?: Humor | null;
  direcao?: DirecaoHumor | null;
  excluir?: number[];
};

export type RespostaSorteio = {
  filmes: Filme[];
  ajustes: string[];
  esgotado: boolean;
};
