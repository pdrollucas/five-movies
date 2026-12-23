import Link from "next/link";
import utilidades from "../../../styles/utilidades.module.css";
import { ArcoLetreiro } from "../ArcoLetreiro/ArcoLetreiro";
import { Raios } from "../../desenhos/Raios/Raios";
import styles from "./Fachada.module.css";

type Props = {
  titulo: [string, string];
  /** Frase da faixa vermelha sob o arco. */
  balcao: string;
  sobreHref: string;
};

/** Topo do Início: raios, arco com o nome do site, link "Sobre" e balcão. */
export function Fachada({ titulo, balcao, sobreHref }: Props) {
  return (
    <header className={styles.fachada}>
      <div className={styles.palco}>
        <Raios />
        <h1 className={utilidades.soLeitor}>{titulo.join(" ")}</h1>
        <div className={styles.arcoCelular}><ArcoLetreiro forma="inicioCelular" linhas={titulo} /></div>
        <div className={styles.arcoComputador}><ArcoLetreiro forma="inicioComputador" linhas={titulo} /></div>
        <Link href={sobreHref} className={styles.sobre}>Sobre</Link>
      </div>
      <p className={styles.balcao}>{balcao}</p>
    </header>
  );
}
