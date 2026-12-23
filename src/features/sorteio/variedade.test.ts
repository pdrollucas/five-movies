import { test } from "node:test";
import assert from "node:assert/strict";
import { cabe, limiteDecadaAtivo } from "./variedade.ts";
import { candidato } from "./fabrica.ts";

test("RN11: no máximo 1 filme por diretor", () => {
  const a = candidato(1, { direcao: ["Ana", "Bia"], ano: 1990 });
  const mesmaPessoa = candidato(2, { direcao: ["Bia"], ano: 2010 });
  assert.equal(cabe([a], mesmaPessoa, true), false);
  assert.equal(cabe([a], candidato(3, { ano: 2010 }), true), true);
});

test("RN11: no máximo 2 filmes por década", () => {
  const dois = [candidato(1, { ano: 2001 }), candidato(2, { ano: 2009 })];
  assert.equal(cabe(dois, candidato(3, { ano: 2005 }), true), false);
  assert.equal(cabe(dois, candidato(4, { ano: 2010 }), true), true);
});

test("RN11: sem o limite de década, só vale o de diretor", () => {
  const dois = [candidato(1, { ano: 2001 }), candidato(2, { ano: 2002 })];
  assert.equal(cabe(dois, candidato(3, { ano: 2003 }), false), true);
});

test("RN11: limite de década não vale com época, movimento ou novidades", () => {
  assert.equal(limiteDecadaAtivo({}, undefined), true);
  assert.equal(limiteDecadaAtivo({ genero: 35 }, undefined), true);
  assert.equal(limiteDecadaAtivo({ anoDe: 1960 }, undefined), false);
  assert.equal(limiteDecadaAtivo({ anoAte: 1989 }, undefined), false);
  assert.equal(limiteDecadaAtivo({ novidades: true }, undefined), false);
  assert.equal(limiteDecadaAtivo({ colecao: "x" }, "movimento"), false);
  assert.equal(limiteDecadaAtivo({ colecao: "oscar" }, "premio"), true);
});
