import type { OpcaoGrade } from "../../ui/controles/GradeGeneros/GradeGeneros";

// Os gêneros com ingresso próprio na grade; id é o do TMDB (docs/tmdb.md). Os demais ficam em "Mais".
export const PRINCIPAIS: (OpcaoGrade & { id: number })[] = [
  { icone: "comedia", rotulo: "Comédia", id: 35 },
  { icone: "drama", rotulo: "Drama", id: 18 },
  { icone: "romance", rotulo: "Romance", id: 10749 },
  { icone: "acao", rotulo: "Ação", id: 28 },
  { icone: "aventura", rotulo: "Aventura", id: 12 },
  { icone: "ficcao", rotulo: "Ficção", id: 878 },
  { icone: "terror", rotulo: "Terror", id: 27 },
  { icone: "suspense", rotulo: "Suspense", id: 53 },
  { icone: "crime", rotulo: "Crime", id: 80 },
  { icone: "faroeste", rotulo: "Faroeste", id: 37 },
];

export const OPCOES: OpcaoGrade[] = [
  { icone: "qualquer", rotulo: "Qualquer" },
  ...PRINCIPAIS,
  { icone: "mais", rotulo: "Mais" },
];
