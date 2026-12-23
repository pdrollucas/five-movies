import { test } from "node:test";
import assert from "node:assert/strict";
import { resolverPedido } from "./resolver.ts";
import { regra } from "./fabrica.ts";

const hoje = new Date("2026-12-22");
const cansado = regra({ duracaoMax: 100 });

test("RN25: recentes são os últimos 5 anos e substituem a época", () => {
  const r = resolverPedido({ recentes: true, anoDe: 1960, anoAte: 1969 }, undefined, hoje);
  assert.equal(r.anoDe, 2022);
  assert.equal(r.anoAte, null);
});

test("RN17: a duração máxima do humor vale quando a pessoa não escolheu", () => {
  assert.equal(resolverPedido({}, cansado, hoje).duracaoMax, 100);
});

test("RN26: a duração da pessoa vale mais que a do humor, mesmo maior", () => {
  assert.equal(resolverPedido({ duracaoMax: 150 }, cansado, hoje).duracaoMax, 150);
  assert.equal(resolverPedido({ duracaoMax: 80 }, cansado, hoje).duracaoMax, 80);
});

test("sem humor nem recentes, o pedido não muda", () => {
  const pedido = { genero: 35, anoDe: 1990, anoAte: 1999, duracaoMax: 120 };
  assert.deepEqual(resolverPedido(pedido, undefined, hoje), pedido);
});
