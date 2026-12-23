import { test } from "node:test";
import assert from "node:assert/strict";
import { sortear } from "./sortear.ts";
import { candidato, regra } from "./fabrica.ts";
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
  // 3 décadas x 4 filmes, 2 por diretor: dá para fechar 5 respeitando a regra.
  const c = Array.from({ length: 12 }, (_, i) =>
    candidato(i + 1, { ano: 1980 + Math.floor(i / 4) * 10, direcao: [`D${i % 6}`] }),
  );
  const { filmes } = sortear(c, {}, ctx());
  assert.equal(filmes.length, 5);
  assert.equal(new Set(filmes.flatMap((f) => f.direcao)).size, 5);
  for (const d of [1980, 1990, 2000]) assert.ok(filmes.filter((f) => f.ano >= d && f.ano < d + 10).length <= 2);
});

test("RN11: com filtro de época a década se repete à vontade", () => {
  const c = Array.from({ length: 8 }, (_, i) => candidato(i + 1, { ano: 2000 + i }));
  const { filmes } = sortear(c, { anoDe: 2000, anoAte: 2009 }, ctx());
  assert.equal(filmes.length, 5);
});

test("o peso decide a ordem: o filme indicado pelo humor sai primeiro", () => {
  const c = [...grande.slice(0, 5), candidato(99, { ano: 2030, generos: [18] })];
  assert.equal(ids(sortear(c, {}, ctx({ regraHumor: regra({ generos: { 18: 10 } }) })))[0], 99);
  assert.notEqual(ids(sortear(c, {}, ctx()))[0], 99);
});

test("RN17: o humor sem duração máxima nunca elimina filmes", () => {
  const r = sortear(grande.slice(0, 5), {}, ctx({ regraHumor: regra({ generos: { 35: -3 } }) }));
  assert.equal(r.filmes.length, 5);
});

test("RN17: a duração máxima do humor elimina e pode ser afrouxada", () => {
  const c = grande.map((f, i) => ({ ...f, duracaoMin: i < 3 ? 90 : 115 }));
  const r = sortear(c, {}, ctx({ regraHumor: regra({ duracaoMax: 100 }) }));
  assert.equal(r.filmes.length, 5);
  assert.deepEqual(r.ajustes, ["Não achei 5 filmes com até 100 min, então ampliei para 120 min."]);
});

test("RN25: recentes filtra os últimos 5 anos e libera a mesma década", () => {
  const c = [...grande, ...Array.from({ length: 5 }, (_, i) => candidato(50 + i, { ano: 2022 + i }))];
  const r = sortear(c, { recentes: true }, ctx());
  assert.deepEqual(ids(r).sort(), [50, 51, 52, 53, 54]);
});

test("menos de 5 possíveis devolve o que houver", () => {
  const r = sortear(grande, { genero: 99 }, ctx());
  assert.deepEqual(r, { filmes: [], ajustes: [], esgotado: false });
  assert.equal(sortear(grande.slice(0, 3), {}, ctx()).filmes.length, 3);
});
