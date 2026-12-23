import type { ReactNode } from "react";
import { BotaoVoltar } from "../../controles/BotaoVoltar/BotaoVoltar";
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
        <div className={styles.voltar}><BotaoVoltar href={voltarHref} rotulo="Voltar para o início" /></div>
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
