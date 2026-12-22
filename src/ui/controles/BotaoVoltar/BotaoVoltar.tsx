import Link from "next/link";
import styles from "./BotaoVoltar.module.css";

type Props = { href: string; rotulo: string };

export function BotaoVoltar({ href, rotulo }: Props) {
  return (
    <Link href={href} aria-label={rotulo} className={styles.voltar}>
      <svg aria-hidden="true" width="22" height="22" viewBox="0 0 22 22">
        <path d="M13.5 4L6.5 11l7 7" />
      </svg>
    </Link>
  );
}
