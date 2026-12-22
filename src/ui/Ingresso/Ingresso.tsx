import Link from "next/link";
import type { ReactNode } from "react";
import styles from "./Ingresso.module.css";

export const CORES = ["amarelo", "rosa", "menta", "petroleo"] as const;

type Visual = {
  cor: (typeof CORES)[number];
  /** "quatro": os quatro cantos recortados. "baixo": só os de baixo. "laterais": meio dos lados. */
  entalhes: "quatro" | "baixo" | "laterais";
  /** Canhoto picotado com a seta, à direita. */
  canhoto?: boolean;
  children: ReactNode;
};
type Props = Visual & ({ href: string; onClick?: never; pressionado?: never } | { href?: never; onClick: () => void; pressionado?: boolean });

function Seta() {
  return (
    <span className={styles.canhoto}>
      <svg aria-hidden="true" width="28" height="28" viewBox="0 0 26 26">
        <circle cx="13" cy="13" r="13" style={{ fill: "var(--vermelho)" }} />
        <path d="M10.5 7.5L16 13l-5.5 5.5" style={{ fill: "none", stroke: "var(--branco)", strokeWidth: 2.6 }} />
      </svg>
    </span>
  );
}

export function Ingresso({ cor, entalhes, canhoto, children, href, onClick, pressionado }: Props) {
  const classe = `${styles.ingresso} ${styles[cor]} ${styles[entalhes]}`;
  const conteudo = (
    <>
      <span className={styles.corpo}>{children}</span>
      {canhoto && <Seta />}
    </>
  );
  if (href !== undefined) {
    return <Link href={href} className={classe}>{conteudo}</Link>;
  }
  return (
    <button type="button" onClick={onClick} aria-pressed={pressionado} className={classe}>
      {conteudo}
    </button>
  );
}
