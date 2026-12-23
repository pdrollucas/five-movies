import { test } from "node:test";
import assert from "node:assert/strict";
import { filtrar } from "./filtros.ts";
import { candidato } from "./fabrica.ts";

const hoje = new Date("2026-12-22");
const ids = (fs: { tmdbId: number }[]) => fs.map((f) => f.tmdbId);

const catalogo = [
  candidato(1, { generos: [35], ano: 2001, duracaoMin: 90 }),
  candidato(2, { generos: [35, 18], ano: 1975, duracaoMin: 150 }),
  candidato(3, { generos: [18], ano: 2005, duracaoMin: 110 }),
  candidato(4, { generos: [35], ano: 2010, duracaoMin: null }),
];

test("RN03: sem filtros usa o catálogo inteiro", () => {
  assert.deepEqual(ids(filtrar(catalogo, {}, hoje)), [1, 2, 3, 4]);
});

test("RN04: gênero, época e duração se somam", () => {
  const r = filtrar(catalogo, { genero: 35, anoDe: 2000, anoAte: 2009, duracaoMax: 120 }, hoje);
  assert.deepEqual(ids(r), [1]);
});

test("filtro de duração descarta filme sem duração", () => {
  assert.deepEqual(ids(filtrar(catalogo, { duracaoMax: 200 }, hoje)), [1, 2, 3]);
});

test("época aceita só um dos limites", () => {
  assert.deepEqual(ids(filtrar(catalogo, { anoDe: 2005 }, hoje)), [3, 4]);
  assert.deepEqual(ids(filtrar(catalogo, { anoAte: 1999 }, hoje)), [2]);
});

test("RN05: exclui os já sorteados", () => {
  assert.deepEqual(ids(filtrar(catalogo, { excluir: [1, 3] }, hoje)), [2, 4]);
});

test("coleção restringe aos filmes dela", () => {
  const c = [candidato(1, { colecoes: ["cinema-novo"] }), candidato(2)];
  assert.deepEqual(ids(filtrar(c, { colecao: "cinema-novo" }, hoje)), [1]);
});

test("RN21: novidades são os últimos 12 meses", () => {
  const c = [
    candidato(1, { lancamento: "2026-03-01" }),
    candidato(2, { lancamento: "2025-12-23" }),
    candidato(3, { lancamento: "2025-12-21" }),
    candidato(4, { lancamento: "2027-01-10" }),
  ];
  assert.deepEqual(ids(filtrar(c, { novidades: true }, hoje)), [1, 2]);
});

test("RN16: em cartaz só traz os em cartaz", () => {
  const c = [candidato(1, { emCartaz: true }), candidato(2)];
  assert.deepEqual(ids(filtrar(c, { emCartaz: true }, hoje)), [1]);
});
