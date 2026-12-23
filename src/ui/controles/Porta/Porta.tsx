import Link from "next/link";
import type { ComponentProps } from "react";
import { Seta } from "../../desenhos/Seta/Seta";
import { NomeDuplo } from "../../estrutura/NomeDuplo/NomeDuplo";
import styles from "./Porta.module.css";

type Props = {
  href: string;
  cor: "amarelo" | "rosa" | "menta";
  /** No celular, a primeira porta só tem os cantos de baixo recortados, porque encosta no balcão. */
  entalhes: "baixo" | "quatro";
  nome: Omit<ComponentProps<typeof NomeDuplo>, "tom">;
  descricao: string;
};

/** Ingresso grande do Início: empilhado no celular, lado a lado e preso ao balcão no computador. */
export function Porta({ href, cor, entalhes, nome, descricao }: Props) {
  return (
    <Link href={href} className={`${styles.porta} ${styles[cor]} ${styles[entalhes]}`}>
      <div className={styles.corpo}>
        <h2 className={styles.nome}><NomeDuplo {...nome} tom="escuro" /></h2>
        <span className={styles.descricao}>{descricao}</span>
      </div>
      <span className={styles.canhoto}><Seta tamanho={28} /></span>
    </Link>
  );
}
