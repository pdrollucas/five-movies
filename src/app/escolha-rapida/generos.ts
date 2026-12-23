import type { OpcaoGrade } from "../../ui/controles/GradeGeneros/GradeGeneros";
import type { Genero } from "../../ui/desenhos/IconeGenero/IconeGenero";
import { rotuloDoGenero } from "../generos.ts";

// Os gêneros com ingresso próprio na grade, na ordem do design; id é o do TMDB. Os demais ficam em "Mais".
export const PRINCIPAIS: (OpcaoGrade & { id: number })[] = (
  [
    ["comedia", 35],
    ["drama", 18],
    ["romance", 10749],
    ["acao", 28],
    ["aventura", 12],
    ["ficcao", 878],
    ["terror", 27],
    ["suspense", 53],
    ["crime", 80],
    ["faroeste", 37],
  ] satisfies [Genero, number][]
).map(([icone, id]) => ({ icone, id, rotulo: rotuloDoGenero(id) }));

export const OPCOES: OpcaoGrade[] = [
  { icone: "qualquer", rotulo: "Qualquer" },
  ...PRINCIPAIS,
  { icone: "mais", rotulo: "Mais" },
];
