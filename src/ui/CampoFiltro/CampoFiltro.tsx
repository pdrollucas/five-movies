import styles from "./CampoFiltro.module.css";

type Props = { rotulo: string; valor: string; onClick: () => void };

export function CampoFiltro({ rotulo, valor, onClick }: Props) {
  return (
    <button type="button" onClick={onClick} className={styles.campo}>
      <span className={styles.textos}>
        <span className={styles.rotulo}>{rotulo}</span>
        <strong className={styles.valor}>{valor}</strong>
      </span>
      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" className={styles.seta}>
        <path d="M2 5l6 6 6-6" />
      </svg>
    </button>
  );
}
