import Link from "next/link";
import type { ReactNode } from "react";
import { ArcoLetreiro } from "../ArcoLetreiro/ArcoLetreiro";
import utilidades from "../../../styles/utilidades.module.css";
import styles from "./Cabine.module.css";
import { Base, Coluna } from "./CabineBase";
import { Raios } from "../../desenhos/Raios/Raios";

type Props = {
  titulo: [string, string];
  voltarHref: string;
  /** Faixa vermelha sob o arco (pergunta, escolha atual). */
  balcao: ReactNode;
  /** Ícone no vão do arco; só aparece no computador. */
  icone?: ReactNode;
  /** As escolhas: abaixo da cabine no celular, à direita no computador. */
  children: ReactNode;
  /** Ação final (o sorteio): faixa escura no rodapé do celular, abaixo das escolhas no computador. */
  rodape?: ReactNode;
};

// Celular e computador são o mesmo componente; o CSS troca o arranjo em 1024 px.
export function Cabine({ titulo, voltarHref, balcao, icone, children, rodape }: Props) {
  return (
    <div className={styles.tela}>
      <aside className={styles.cabine}>
        <div className={styles.fundo}><Raios /></div>
        <Link href={voltarHref} aria-label="Voltar para o início" className={styles.voltar}>
          <svg aria-hidden="true" width="22" height="22" viewBox="0 0 22 22">
            <path d="M13.5 4L6.5 11l7 7" style={{ fill: "none", stroke: "currentColor", strokeWidth: 3 }} />
          </svg>
        </Link>
        {/* O texto do arco é desenho; este título é o que leitores de tela leem. */}
        <h1 className={utilidades.soLeitor}>{titulo.join(" ")}</h1>
        <div className={styles.vao}>
          <div className={styles.arcoLargo}><ArcoLetreiro forma="largo" linhas={titulo} /></div>
          <div className={styles.arcoAlto}>
            <ArcoLetreiro forma="alto" linhas={titulo}>{icone}</ArcoLetreiro>
          </div>
        </div>
        <div className={styles.balcao}>{balcao}</div>
        <Base />
      </aside>
      <Coluna />
      <main className={styles.lado}>
        <div className={styles.escolhas}>{children}</div>
        {rodape && <div className={styles.rodape}>{rodape}</div>}
      </main>
    </div>
  );
}
