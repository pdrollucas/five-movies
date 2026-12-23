import Link from "next/link";
import type { ReactNode } from "react";
import utilidades from "../../../styles/utilidades.module.css";
import { Seta } from "../../desenhos/Seta/Seta";
import styles from "./Ingresso.module.css";

export const CORES = ["amarelo", "rosa", "menta", "petroleo"] as const;

type Visual = {
  /** Com escolhido, é a cor de quando está escolhido. */
  cor: (typeof CORES)[number];
  /** "quatro": os quatro cantos recortados. "baixo": só os de baixo. "laterais": meio dos lados. */
  entalhes: "quatro" | "baixo" | "laterais";
  /** Canhoto picotado com a seta, à direita. "computador" só o mostra a partir de 1024 px. */
  canhoto?: boolean | "computador";
  children: ReactNode;
};
type Escolha = {
  href?: never;
  onClick: () => void;
  /** Ingresso de escolha: petróleo até ser escolhido; aí toma a cor e fica marcado (aria-pressed). */
  escolhido?: boolean;
};
type Props = Visual & ({ href: string; onClick?: never; escolhido?: never } | Escolha);

function Canhoto({ soComputador }: { soComputador: boolean }) {
  return (
    <span className={`${styles.canhoto} ${soComputador ? utilidades.soComputador : ""}`}>
      <Seta tamanho={28} />
    </span>
  );
}

export function Ingresso({ cor, entalhes, canhoto, children, href, onClick, escolhido }: Props) {
  const classe = `${styles.ingresso} ${styles[escolhido === false ? "petroleo" : cor]} ${styles[entalhes]}`;
  const conteudo = (
    <>
      <span className={styles.corpo}>{children}</span>
      {canhoto && <Canhoto soComputador={canhoto === "computador"} />}
    </>
  );
  if (href !== undefined) {
    return <Link href={href} className={classe}>{conteudo}</Link>;
  }
  return (
    <button type="button" onClick={onClick} aria-pressed={escolhido} className={classe}>
      {conteudo}
    </button>
  );
}
