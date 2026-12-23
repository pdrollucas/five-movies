import type { OpcaoGenero } from "../ui/paineis/PainelGenero/PainelGenero";

// Os 18 gêneros de "Mais": os do TMDB (docs/tmdb.md) sem "Cinema TV", com os nomes do design.
export const TODOS: OpcaoGenero[] = [
  { id: 28, rotulo: "Ação" },
  { id: 16, rotulo: "Animação" },
  { id: 12, rotulo: "Aventura" },
  { id: 35, rotulo: "Comédia" },
  { id: 80, rotulo: "Crime" },
  { id: 99, rotulo: "Documentário" },
  { id: 18, rotulo: "Drama" },
  { id: 10751, rotulo: "Família" },
  { id: 14, rotulo: "Fantasia" },
  { id: 37, rotulo: "Faroeste" },
  { id: 878, rotulo: "Ficção" },
  { id: 10752, rotulo: "Guerra" },
  { id: 36, rotulo: "História" },
  { id: 9648, rotulo: "Mistério" },
  { id: 10402, rotulo: "Musical" },
  { id: 10749, rotulo: "Romance" },
  { id: 53, rotulo: "Suspense" },
  { id: 27, rotulo: "Terror" },
];

/** null (ou id fora da lista) = "Qualquer" (RN03). */
export function rotuloDoGenero(id: number | null): string {
  return TODOS.find((g) => g.id === id)?.rotulo ?? "Qualquer";
}
