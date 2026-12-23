import { test } from "node:test";
import assert from "node:assert/strict";
import { peso, pontosHumor, qualidade } from "./pontuar.ts";
import { candidato, regra } from "./fabrica.ts";

const DRAMA = 18;
const ROMANCE = 10749;
const COMEDIA = 35;
const ANIMACAO = 16;

// Exemplo do humor "triste" (documentação, tabela de humores).
const tristeManter = regra({ generos: { [DRAMA]: 3, [ROMANCE]: 3, [COMEDIA]: -3 } });
const tristeMudar = regra({
  generos: { [COMEDIA]: 3, [ANIMACAO]: 3, [DRAMA]: -3 },
  palavrasChave: { 9713: 2 },
});

test("qualidade vai de 0 a 2 conforme a nota média", () => {
  assert.equal(qualidade(3), 0);
  assert.equal(qualidade(5), 0);
  assert.equal(qualidade(7), 1);
  assert.equal(qualidade(9), 2);
  assert.equal(qualidade(10), 2);
});

test("RN17: soma os pesos de gênero e palavra-chave; gênero que destoa subtrai", () => {
  const filme = candidato(1, { generos: [COMEDIA, ANIMACAO], palavrasChave: [9713, 1] });
  assert.equal(pontosHumor(filme, tristeMudar), 8);
  assert.equal(pontosHumor(filme, tristeManter), -3);
});

test("RN17: sem humor, os pontos de humor valem 0", () => {
  assert.equal(pontosHumor(candidato(1, { generos: [DRAMA] })), 0);
});

test("o mesmo filme pontua diferente em manter e mudar", () => {
  const drama = candidato(1, { generos: [DRAMA, ROMANCE] });
  assert.equal(pontosHumor(drama, tristeManter), 6);
  assert.equal(pontosHumor(drama, tristeMudar), -3);
});

test("peso = exp(pontos / 2)", () => {
  const filme = candidato(1, { generos: [DRAMA], notaMedia: 7 });
  assert.equal(peso(filme), Math.exp(1 / 2));
  assert.equal(peso(filme, tristeManter), Math.exp(4 / 2));
  assert.ok(peso(filme, tristeManter) > peso(filme, tristeMudar));
});
