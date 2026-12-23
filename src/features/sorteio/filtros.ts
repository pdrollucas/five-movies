import type { Candidato, Pedido } from "./tipos.ts";

const dia = (data: Date) => data.toISOString().slice(0, 10);

// RN21: novidades são os lançamentos dos últimos 12 meses. `lancamento` é ISO, então compara como texto.
function janelaNovidades(hoje: Date): [string, string] {
  const inicio = new Date(hoje);
  inicio.setFullYear(inicio.getFullYear() - 1);
  return [dia(inicio), dia(hoje)];
}

// RN03, RN04 e RN05: todos os filtros são opcionais e se somam; `excluir` tira os já sorteados.
export function filtrar(catalogo: Candidato[], pedido: Pedido, hoje: Date): Candidato[] {
  const excluir = new Set(pedido.excluir ?? []);
  const [desde, ate] = janelaNovidades(hoje);
  return catalogo.filter(
    (f) =>
      !excluir.has(f.tmdbId) &&
      (pedido.genero == null || f.generos.includes(pedido.genero)) &&
      (pedido.anoDe == null || f.ano >= pedido.anoDe) &&
      (pedido.anoAte == null || f.ano <= pedido.anoAte) &&
      // Sem duração conhecida, não dá para garantir o limite: o filme fica de fora.
      (pedido.duracaoMax == null || (f.duracaoMin !== null && f.duracaoMin <= pedido.duracaoMax)) &&
      (!pedido.colecao || f.colecoes.includes(pedido.colecao)) &&
      (!pedido.novidades || (f.lancamento >= desde && f.lancamento <= ate)) &&
      (!pedido.emCartaz || f.emCartaz),
  );
}
