import { test } from "node:test";
import assert from "node:assert/strict";
import { sortear } from "./sortear.ts";
import { candidato } from "./fabrica.ts";
import type { Contexto } from "./tipos.ts";

const ctx = (extra: Partial<Contexto> = {}): Contexto => ({
  hoje: new Date("2026-12-22"),
  aleatorio: () => 0.5,
  ...extra,
});

// Décadas diferentes para a variedade não atrapalhar.
const ano = (i: number) => 1910 + i * 10;

test("RN08/RN09: duração afrouxa 20 min e avisa", () => {
  const c = [
    ...Array.from({ length: 3 }, (_, i) => candidato(i + 1, { ano: ano(i), duracaoMin: 80 })),
    ...Array.from({ length: 3 }, (_, i) => candidato(i + 4, { ano: ano(i + 3), duracaoMin: 105 })),
  ];
  const r = sortear(c, { duracaoMax: 90 }, ctx());
  assert.equal(r.filmes.length, 5);
  assert.deepEqual(r.ajustes, ["Não achei 5 filmes com até 90 min, então ampliei para 110 min."]);
});

test("RN09: época afrouxa 5 anos para cada lado e avisa", () => {
  const c = [
    ...Array.from({ length: 4 }, (_, i) => candidato(i + 1, { ano: 1990 + i })),
    candidato(5, { ano: 1986 }),
  ];
  const r = sortear(c, { anoDe: 1990, anoAte: 1999 }, ctx());
  assert.equal(r.filmes.length, 5);
  assert.equal(r.ajustes.length, 1);
  assert.match(r.ajustes[0], /1990 a 1999.*1985 a 2004/);
});

test("RN09: a época só entra se a duração não bastar", () => {
  const c = [
    ...Array.from({ length: 5 }, (_, i) => candidato(i + 1, { ano: 1990 + i, duracaoMin: i < 2 ? 80 : 105 })),
    candidato(6, { ano: 1986, duracaoMin: 80 }),
  ];
  const r = sortear(c, { anoDe: 1990, anoAte: 1999, duracaoMax: 90 }, ctx());
  assert.equal(r.ajustes.length, 1);
  assert.match(r.ajustes[0], /min/);
});

test("RN09: duração e época se acumulam quando só a duração não basta", () => {
  const c = [
    ...Array.from({ length: 3 }, (_, i) => candidato(i + 1, { ano: 1990 + i, duracaoMin: 105 })),
    candidato(4, { ano: 1987, duracaoMin: 105 }),
    candidato(5, { ano: 2002, duracaoMin: 105 }),
  ];
  const r = sortear(c, { anoDe: 1990, anoAte: 1999, duracaoMax: 90 }, ctx());
  assert.equal(r.filmes.length, 5);
  assert.equal(r.ajustes.length, 2);
  assert.match(r.ajustes[0], /até 90 min.*110 min/);
});

test("RN08: não afrouxa quando já há 5", () => {
  const c = Array.from({ length: 6 }, (_, i) => candidato(i + 1, { ano: ano(i), duracaoMin: 80 }));
  assert.deepEqual(sortear(c, { duracaoMax: 90 }, ctx()).ajustes, []);
});

test("RN10: gênero, coleção, em cartaz e novidades nunca afrouxam", () => {
  const c = Array.from({ length: 8 }, (_, i) =>
    candidato(i + 1, { ano: ano(i), generos: [35], colecoes: ["a"], emCartaz: false }),
  );
  assert.equal(sortear(c, { genero: 18 }, ctx()).filmes.length, 0);
  assert.equal(sortear(c, { colecao: "b" }, ctx()).filmes.length, 0);
  assert.equal(sortear(c, { emCartaz: true }, ctx()).filmes.length, 0);
  assert.equal(sortear(c, { novidades: true }, ctx()).filmes.length, 0);
});

test("RN10: faltando mesmo afrouxando, mostra os que há e explica", () => {
  const c = Array.from({ length: 3 }, (_, i) => candidato(i + 1, { ano: ano(i) }));
  const r = sortear(c, {}, ctx());
  assert.equal(r.filmes.length, 3);
  assert.deepEqual(r.ajustes, ["Só existem estes 3 no catálogo com o seu pedido."]);
});

test("RN12: a variedade cede antes dos filtros", () => {
  const c = Array.from({ length: 6 }, (_, i) => candidato(i + 1, { ano: 2000 + i, direcao: ["Mesmo"] }));
  const r = sortear(c, { duracaoMax: 120 }, ctx());
  assert.equal(r.filmes.length, 5);
  assert.deepEqual(r.ajustes, []);
});

test("RN07: tudo já sorteado marca esgotado", () => {
  const c = Array.from({ length: 6 }, (_, i) => candidato(i + 1, { ano: ano(i) }));
  const r = sortear(c, { excluir: [1, 2, 3, 4, 5, 6] }, ctx());
  assert.deepEqual(r, { filmes: [], ajustes: [], esgotado: true });
});

test("RN07: pedido sem filmes não é esgotado", () => {
  const c = [candidato(1)];
  assert.equal(sortear(c, { genero: 99, excluir: [1] }, ctx()).esgotado, false);
});
