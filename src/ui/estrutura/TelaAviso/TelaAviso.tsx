import type { ComponentProps, ReactNode } from "react";
import { Palco } from "./Palco";
import styles from "./TelaAviso.module.css";

type Props = ComponentProps<typeof Palco> & {
  titulo: string;
  texto: string;
  /** Entre o texto e as ações (o pedido, na lista esgotada). */
  children?: ReactNode;
  /** Botão principal primeiro, depois o secundário; no computador a ordem se inverte. */
  acoes: ReactNode;
};

// Telas cheias de aviso (9, 10 e 11). Celular e computador são o mesmo componente; o CSS troca o arco.
export function TelaAviso({ titulo, texto, children, acoes, ...palco }: Props) {
  return (
    <div className={styles.tela}>
      <Palco {...palco} />
      <main className={styles.principal}>
        <h1 className={styles.balcao}>{titulo}</h1>
        <div className={styles.corpo}>
          <p className={styles.texto}>{texto}</p>
          {children}
        </div>
      </main>
      <div className={styles.acoes}>{acoes}</div>
    </div>
  );
}
