import { buscaDoPedido } from "../features/sorteio/busca";
import type { Pedido } from "../features/sorteio/tipos";

// Todo caminho que sorteia leva ao resultado com o pedido na URL.
export function enderecoDoResultado(pedido: Pedido): string {
  const busca = buscaDoPedido(pedido);
  return busca ? `/resultado?${busca}` : "/resultado";
}
