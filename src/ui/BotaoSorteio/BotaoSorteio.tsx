import styles from "./BotaoSorteio.module.css";

type Props = { children: string; onClick: () => void };

export function BotaoSorteio({ children, onClick }: Props) {
  return (
    <button type="button" onClick={onClick} className={styles.botao}>
      <span className={styles.texto}>{children}</span>
      <span className={styles.canhoto}>
        <svg aria-hidden="true" width="32" height="32" viewBox="0 0 30 30">
          <rect width="30" height="30" rx="7" className={styles.dado} />
          <g className={styles.pontos}>
            <circle cx="8.5" cy="8.5" r="3" />
            <circle cx="21.5" cy="8.5" r="3" />
            <circle cx="15" cy="15" r="3" />
            <circle cx="8.5" cy="21.5" r="3" />
            <circle cx="21.5" cy="21.5" r="3" />
          </g>
        </svg>
      </span>
    </button>
  );
}
