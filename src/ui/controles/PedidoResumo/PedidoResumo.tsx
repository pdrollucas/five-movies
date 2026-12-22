import Link from "next/link";
import { Seta } from "../../desenhos/Seta/Seta";
import styles from "./PedidoResumo.module.css";

/** `ampliada`: linha que o sorteio afrouxou (RN08); sai em vermelho. */
export type LinhaPedido = { texto: string; ampliada?: boolean };

type Props = {
  linhas: LinhaPedido[];
  /** "vertical" fica ao lado dos pôsteres; "horizontal" é a faixa larga das telas de aviso. */
  forma: "vertical" | "horizontal";
  /** Com `mudarHref`, o ingresso vira o atalho "MUDAR" para refazer o pedido. */
  mudarHref?: string;
};

export function PedidoResumo({ linhas, forma, mudarHref }: Props) {
  const horizontal = forma === "horizontal";
  const resumo = linhas.map((l) => l.texto).join(", ");
  const classe = `${styles.pedido} ${styles[forma]} ${mudarHref ? styles.link : ""}`;
  const conteudo = (
    <>
      <span className={styles.titulo}>Seu pedido</span>
      {horizontal ? (
        <span>{resumo}</span>
      ) : (
        linhas.map((l) => (
          <span key={l.texto} className={l.ampliada ? styles.ampliada : undefined}>{l.texto}</span>
        ))
      )}
      {mudarHref && <span className={styles.mudar}>MUDAR <Seta tamanho={24} /></span>}
    </>
  );
  return mudarHref ? (
    <Link href={mudarHref} className={classe} aria-label={`Mudar o pedido: ${resumo}`}>
      {conteudo}
    </Link>
  ) : (
    <div className={classe}>{conteudo}</div>
  );
}
