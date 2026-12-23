import assert from "node:assert/strict";
import { test } from "node:test";
import { PRINCIPAIS } from "./generos.ts";

// Um id fora da lista completa cairia em "Qualquer" sem aviso.
test("todo gênero com ingresso na grade tem nome na lista completa", () => {
  for (const { icone, id, rotulo } of PRINCIPAIS) assert.notEqual(rotulo, "Qualquer", `${icone}: id ${id}`);
});
