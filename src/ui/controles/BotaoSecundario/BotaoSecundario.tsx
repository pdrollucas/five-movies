import Link from "next/link";
import styles from "./BotaoSecundario.module.css";

type Props = { children: string } & ({ href: string; onClick?: never } | { href?: never; onClick: () => void });

/** Ação de apoio ao lado do botão principal ("Cancelar", "Mudar o pedido", "Voltar para o início"). */
export function BotaoSecundario({ children, href, onClick }: Props) {
  if (href !== undefined) {
    return <Link href={href} className={styles.botao}>{children}</Link>;
  }
  return <button type="button" onClick={onClick} className={styles.botao}>{children}</button>;
}
