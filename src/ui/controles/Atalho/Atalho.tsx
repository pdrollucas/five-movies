import Link from "next/link";
import styles from "./Atalho.module.css";

type Props = { href: string; titulo: string; descricao: string };

/** Placa branca que sorteia direto de uma lista (Novidades, Vencedores do Oscar).
 *  Sem prefetch: o resultado é sorteado na hora (RN23), não adianta carregar antes. */
export function Atalho({ href, titulo, descricao }: Props) {
  return (
    <Link href={href} prefetch={false} className={styles.atalho}>
      <strong className={styles.titulo}>{titulo}</strong>
      <span className={styles.descricao}>{descricao}</span>
    </Link>
  );
}
