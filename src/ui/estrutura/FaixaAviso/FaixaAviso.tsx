import styles from "./FaixaAviso.module.css";

/** Explica um ajuste do sorteio (RN08 a RN10). Fica sob o balcão da tela de resultado. */
export function FaixaAviso({ children }: { children: string }) {
  return (
    <p role="status" className={styles.faixa}>
      {children}
    </p>
  );
}
