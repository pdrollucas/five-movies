import type { ReactNode } from "react";
import { Dado, type CorDado } from "../Dado/Dado";
import styles from "./DadosSorteando.module.css";

const DADOS: { pontos: 1 | 2 | 3 | 4 | 5; fundo: CorDado }[] = [
  { pontos: 1, fundo: "laranja" },
  { pontos: 2, fundo: "azul" },
  { pontos: 3, fundo: "amarelo" },
  { pontos: 4, fundo: "menta" },
  { pontos: 5, fundo: "rosa" },
];

type Props = {
  /** Sexta célula da grade: o pedido, ao lado dos pôsteres. */
  children?: ReactNode;
};

/** Cinco molduras com um dado cada, no lugar dos pôsteres enquanto o sorteio roda. */
export function DadosSorteando({ children }: Props) {
  return (
    <ul className={styles.grade}>
      {DADOS.map(({ pontos, fundo }, i) => (
        <li key={pontos} className={styles.celula} aria-hidden="true">
          <span className={styles.moldura}>
            <span className={styles.vao}>
              <span className={styles.dado} style={{ animationDelay: `${i * 0.16}s` }}>
                <Dado pontos={pontos} fundo={fundo} tamanho={56} />
              </span>
            </span>
          </span>
          <span className={styles.barra} />
          <span className={styles.barra} />
        </li>
      ))}
      {children && <li className={styles.extra}>{children}</li>}
    </ul>
  );
}
