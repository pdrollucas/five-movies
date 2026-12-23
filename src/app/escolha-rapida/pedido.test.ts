import { test } from "node:test";
import assert from "node:assert/strict";
import { pedidoDaEscolha } from "./pedido.ts";

test("tudo em Qualquer não filtra nada (RN03)", () => {
  assert.deepEqual(pedidoDaEscolha(null, { modo: "qualquer" }, "qualquer"), {});
});

test("décadas viram o período do 1º ano da primeira ao último da última", () => {
  assert.deepEqual(pedidoDaEscolha(35, { modo: "decadas", de: 1960, ate: 1980 }, "ate120"), {
    genero: 35,
    anoDe: 1960,
    anoAte: 1989,
    duracaoMax: 120,
  });
});

test("recentes e em cartaz viram as marcas do pedido (RN16, RN25)", () => {
  assert.deepEqual(pedidoDaEscolha(null, { modo: "recentes" }, "ate90"), { recentes: true, duracaoMax: 90 });
  assert.deepEqual(pedidoDaEscolha(null, { modo: "cartaz" }, "ate150"), { emCartaz: true, duracaoMax: 150 });
});
