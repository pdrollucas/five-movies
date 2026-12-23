import { filtrar } from "./filtros.ts";
import type { Candidato, Pedido } from "./tipos.ts";

export const QUANTIDADE = 5;
const FOLGA_DURACAO = 20;
const FOLGA_EPOCA = 5;

type Passo = (pedido: Pedido) => { pedido: Pedido; aviso: string } | null;

const duracao: Passo = (p) => {
  if (p.duracaoMax == null) return null;
  const novo = p.duracaoMax + FOLGA_DURACAO;
  return {
    pedido: { ...p, duracaoMax: novo },
    aviso: `Não achei ${QUANTIDADE} filmes com até ${p.duracaoMax} min, então ampliei para ${novo} min.`,
  };
};

const faixa = (de?: number | null, ate?: number | null) =>
  de != null && ate != null ? `${de} a ${ate}` : de != null ? `desde ${de}` : `até ${ate}`;

const epoca: Passo = (p) => {
  if (p.anoDe == null && p.anoAte == null) return null;
  const anoDe = p.anoDe == null ? null : p.anoDe - FOLGA_EPOCA;
  const anoAte = p.anoAte == null ? null : p.anoAte + FOLGA_EPOCA;
  return {
    pedido: { ...p, anoDe, anoAte },
    aviso: `Não achei ${QUANTIDADE} filmes na época ${faixa(p.anoDe, p.anoAte)}, então ampliei para ${faixa(anoDe, anoAte)}.`,
  };
};

// RN10: o que faltar depois de afrouxar é explicado, não escondido.
export const avisoPoucosFilmes = (n: number) => `Só existem estes ${n} no catálogo com o seu pedido.`;

// RN09: ordem fixa, um filtro por vez. RN10: o resto (gênero, coleção, em cartaz, novidades) nunca muda.
const PASSOS: Passo[] = [duracao, epoca];

// RN08: afrouxa até haver 5 filmes possíveis ou acabarem os passos.
export function afrouxar(catalogo: Candidato[], pedido: Pedido, hoje: Date) {
  let atual = pedido;
  let filtrados = filtrar(catalogo, atual, hoje);
  const ajustes: string[] = [];
  for (const passo of PASSOS) {
    if (filtrados.length >= QUANTIDADE) break;
    const r = passo(atual);
    if (!r) continue;
    atual = r.pedido;
    ajustes.push(r.aviso);
    filtrados = filtrar(catalogo, atual, hoje);
  }
  return { filtrados, ajustes };
}
