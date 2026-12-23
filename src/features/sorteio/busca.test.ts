import { test } from "node:test";
import assert from "node:assert/strict";
import { buscaDoPedido } from "./busca.ts";

test("pedido vazio vira busca vazia (RN03)", () => {
  assert.equal(buscaDoPedido({}), "");
});

test("só os campos preenchidos entram na busca", () => {
  const busca = buscaDoPedido({
    genero: 35,
    anoDe: 2000,
    anoAte: 2009,
    duracaoMax: 120,
    colecao: null,
    emCartaz: false,
    recentes: true,
    excluir: [],
  });
  assert.equal(busca, "genero=35&anoDe=2000&anoAte=2009&duracaoMax=120&recentes=1");
});

test("verdadeiro vira 1", () => {
  assert.equal(buscaDoPedido({ novidades: true }), "novidades=1");
});

test("lista de excluídos vira valores separados por vírgula", () => {
  assert.equal(buscaDoPedido({ excluir: [603, 550] }), "excluir=603%2C550");
});
