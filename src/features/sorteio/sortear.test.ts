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

const ids = (r: { filmes: { tmdbId: number }[] }) => r.filmes.map((f) => f.tmdbId);

// Anos em décadas diferentes para a variedade não atrapalhar.
const grande = Array.from({ length: 12 }, (_, i) => candidato(i + 1, { ano: 1910 + i * 10 }));

test("RN01: devolve 5 filmes diferentes entre si", () => {
  const filmes = ids(sortear(grande, {}, ctx()));
  assert.equal(filmes.length, 5);
  assert.equal(new Set(filmes).size, 5);
});

test("RN05: sortear de novo com excluir não repete filmes", () => {
  const primeiro = ids(sortear(grande, {}, ctx()));
  const segundo = ids(sortear(grande, { excluir: primeiro }, ctx()));
  assert.equal(segundo.length, 5);
  assert.ok(segundo.every((id) => !primeiro.includes(id)));
});

test("resultado vem do aleatório injetado", () => {
  const a = ids(sortear(grande, {}, ctx({ aleatorio: () => 0 })));
  const b = ids(sortear(grande, {}, ctx({ aleatorio: () => 0.99 })));
  assert.notDeepEqual(a, b);
  assert.deepEqual(a, ids(sortear(grande, {}, ctx({ aleatorio: () => 0 }))));
});

test("RN11: nunca 2 filmes do mesmo diretor nem 3 da mesma década", () => {
  const c = Array.from({ length: 20 }, (_, i) =>
    candidato(i + 1, { ano: 2000 + (i % 3), direcao: [`D${i % 8}`] }),
  );
  const { filmes } = sortear(c, {}, ctx());
  assert.ok(filmes.length <= 2);
  assert.equal(new Set(filmes.flatMap((f) => f.direcao)).size, filmes.length);
});

test("RN11: com filtro de época a década se repete à vontade", () => {
  const c = Array.from({ length: 8 }, (_, i) => candidato(i + 1, { ano: 2000 + i }));
  const { filmes } = sortear(c, { anoDe: 2000, anoAte: 2009 }, ctx());
  assert.equal(filmes.length, 5);
});

test("menos de 5 possíveis devolve o que houver, sem ajustes", () => {
  const r = sortear(grande, { genero: 99 }, ctx());
  assert.deepEqual(r, { filmes: [], ajustes: [], esgotado: false });
  assert.equal(sortear(grande.slice(0, 3), {}, ctx()).filmes.length, 3);
});
