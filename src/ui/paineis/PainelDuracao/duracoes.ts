// Opções do painel de duração; minutos é o teto que cada uma põe no pedido (null = sem teto).
export const DURACOES = [
  { id: "qualquer", rotulo: "Qualquer", minutos: null },
  { id: "ate90", rotulo: "Até 90 min", minutos: 90 },
  { id: "ate120", rotulo: "Até 2 horas", minutos: 120 },
  { id: "ate150", rotulo: "Até 2h30", minutos: 150 },
] as const;
export type Duracao = (typeof DURACOES)[number]["id"];

const opcao = (id: Duracao) => DURACOES.find((d) => d.id === id);

export const textoDuracao = (id: Duracao) => opcao(id)?.rotulo ?? "";
export const minutosDuracao = (id: Duracao) => opcao(id)?.minutos ?? null;
