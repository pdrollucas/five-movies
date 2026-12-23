import type { Pedido } from "./tipos.ts";

// Campos do corpo de POST /api/sorteio como busca de URL; vazios ficam de fora (RN03).
export function buscaDoPedido(pedido: Pedido): string {
  const busca = new URLSearchParams();
  for (const [campo, valor] of Object.entries(pedido)) {
    if (valor == null || valor === false || (Array.isArray(valor) && valor.length === 0)) continue;
    busca.set(campo, valor === true ? "1" : String(valor));
  }
  return busca.toString();
}
