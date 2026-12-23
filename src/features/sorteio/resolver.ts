import type { Pedido, RegraHumor } from "./tipos.ts";

const ANOS_RECENTES = 5; // RN25 (proposta)

// Traduz o pedido nos filtros que de fato valem, antes de filtrar e afrouxar.
export function resolverPedido(pedido: Pedido, regra: RegraHumor | undefined, hoje: Date): Pedido {
  const resolvido = { ...pedido };
  // RN25: vira uma época comum, então RN09 e RN11 a tratam como qualquer outra.
  if (pedido.recentes) {
    resolvido.anoDe = hoje.getUTCFullYear() - (ANOS_RECENTES - 1);
    resolvido.anoAte = null;
    delete resolvido.recentes; // a época agora mora só em anoDe
  }
  // RN17 e RN26: o humor só limita a duração quando a pessoa não escolheu uma.
  if (regra?.duracaoMax != null && pedido.duracaoMax == null) {
    resolvido.duracaoMax = regra.duracaoMax;
  }
  return resolvido;
}
