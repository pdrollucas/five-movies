import type { Pedido } from "../../features/sorteio/tipos.ts";
// Direto dos .ts, não dos painéis .tsx: o `node --test` não carrega .tsx nem CSS.
import { minutosDuracao, type Duracao } from "../../ui/paineis/PainelDuracao/duracoes.ts";
import { ultimoAno, type Epoca } from "../../ui/paineis/PainelEpoca/useDecadas.ts";

function periodo(epoca: Epoca): Pedido {
  switch (epoca.modo) {
    case "decadas":
      return { anoDe: epoca.de, anoAte: ultimoAno(epoca.ate) };
    case "recentes":
      return { recentes: true };
    case "cartaz":
      return { emCartaz: true }; // RN16
    default:
      return {};
  }
}

// Só os campos escolhidos: "Qualquer" não entra no pedido (RN03).
export function pedidoDaEscolha(genero: number | null, epoca: Epoca, duracao: Duracao): Pedido {
  const duracaoMax = minutosDuracao(duracao);
  return {
    ...(genero !== null && { genero }),
    ...periodo(epoca),
    ...(duracaoMax !== null && { duracaoMax }),
  };
}
