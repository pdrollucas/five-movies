import type { Filme, Pedido, RespostaSorteio } from "./tipos";

// Exemplos das telas do design. Ids, direção, elenco e sinopses são ilustrativos;
// o passo 30 troca tudo por dados reais do banco.
const exemplo = (
  tmdbId: number,
  titulo: string,
  ano: number,
  duracaoMin: number,
  extra: Partial<Filme> = {},
): Filme => ({
  tmdbId,
  titulo,
  ano,
  duracaoMin,
  direcao: [],
  elenco: [],
  sinopse: "Sinopse de exemplo.",
  posterUrl: null,
  oscarMelhorFilme: null,
  ...extra,
});

const chicago = exemplo(1574, "Chicago", 2002, 113, {
  direcao: ["Rob Marshall"],
  elenco: ["Renée Zellweger", "Catherine Zeta-Jones", "Richard Gere"],
  sinopse:
    "Na Chicago dos anos 1920, duas artistas presas por assassinato disputam a fama e o mesmo advogado.",
  oscarMelhorFilme: 2003,
});

export const comedias2000: Filme[] = [
  exemplo(1001, "O Auto da Compadecida", 2000, 104),
  chicago,
  exemplo(1584, "Escola de Rock", 2003, 109),
  exemplo(1003, "Todo Mundo Quase Morto", 2004, 99),
  exemplo(1004, "Saneamento Básico, o Filme", 2007, 112),
];

export const cinemaNovo: Filme[] = [
  // Tela 6d: sem pôster, sem sinopse (RN29).
  exemplo(2001, "Vidas Secas", 1963, 103, {
    direcao: ["Leon Hirszman"],
    elenco: ["Fernanda Montenegro", "Ivan Cândido", "Paulo Gracindo"],
    sinopse: null,
  }),
  exemplo(2002, "Deus e o Diabo na Terra do Sol", 1964, 120),
  exemplo(2003, "Os Fuzis", 1964, 80),
  exemplo(2004, "A Falecida", 1965, 85),
  exemplo(2005, "Macunaíma", 1969, 108),
];

export const vencedoresOscar: Filme[] = [
  exemplo(289, "Casablanca", 1942, 102, { oscarMelhorFilme: 1944 }),
  exemplo(238, "O Poderoso Chefão", 1972, 175, { oscarMelhorFilme: 1973 }),
  exemplo(597, "Titanic", 1997, 194, { oscarMelhorFilme: 1998 }),
  exemplo(98, "Gladiador", 2000, 155, { oscarMelhorFilme: 2001 }),
  exemplo(496243, "Parasita", 2019, 132, { oscarMelhorFilme: 2020 }),
];

export const humorTristeMudar: Filme[] = [
  exemplo(872, "Cantando na Chuva", 1952, 103),
  exemplo(8392, "Meu Amigo Totoro", 1988, 86),
  comedias2000[0],
  exemplo(14160, "Up: Altas Aventuras", 2009, 96),
  exemplo(346648, "As Aventuras de Paddington 2", 2017, 104),
];

export const novidades: Filme[] = [112, 98, 131, 104, 89].map((min, i) =>
  exemplo(3001 + i, `Filme recente ${i + 1}`, 2026, min),
);

export const faroestes1930: Filme[] = [
  exemplo(4001, "No Tempo das Diligências", 1939, 96),
  exemplo(4002, "Cimarron", 1931, 123),
  exemplo(4003, "Atire a Primeira Pedra", 1939, 95),
];

export const pedidoComedia: Pedido = {
  genero: 35,
  anoDe: 2000,
  anoAte: 2009,
  duracaoMax: 120,
  excluir: [],
};

export const respostaComedia: RespostaSorteio = {
  filmes: comedias2000,
  ajustes: [],
  esgotado: false,
};

// Tela 6e (RN08).
export const respostaAmpliada: RespostaSorteio = {
  filmes: comedias2000,
  ajustes: ["Não achei 5 filmes com até 90 min, então ampliei para 110 min."],
  esgotado: false,
};

// Tela 9 (RN07).
export const respostaEsgotada: RespostaSorteio = { filmes: [], ajustes: [], esgotado: true };
