import type { FC, SVGProps } from "react";
import { BotaoVoltar } from "../../controles/BotaoVoltar/BotaoVoltar";
import { Lanterninha } from "../../desenhos/Lanterninha/Lanterninha";
import { ArcoLetreiro } from "../ArcoLetreiro/ArcoLetreiro";
import { Raios } from "../../desenhos/Raios/Raios";
import FilmeRasgado from "./svg/filme-rasgado.svg";
import FilmeRasgadoComputador from "./svg/filme-rasgado-computador.svg";
import PlacaEsgotado from "./svg/placa-esgotado.svg";
import styles from "./Palco.module.css";

// A tira de filme atravessa o arco largo do computador, por isso tem um desenho próprio.
type Svg = FC<SVGProps<SVGSVGElement>>;
const ADERECOS: Record<"esgotado" | "filme", { celular: Svg; computador?: Svg }> = {
  esgotado: { celular: PlacaEsgotado },
  filme: { celular: FilmeRasgado, computador: FilmeRasgadoComputador },
};

type Adereco = keyof typeof ADERECOS;

type Props = {
  rosto: "esgotada" | "erro" | "naoEncontrado";
  /** Objeto que o lanterninha segura ou que cruza o rosto. */
  adereco?: Adereco;
  /** Texto da placa escura no arco (tela 404). */
  placa?: string;
  voltarHref: string;
};

/** Parte de cima das telas de aviso: raios, arco, lanterninha e adereço. */
export function Palco({ rosto, adereco, placa, voltarHref }: Props) {
  const Celular = adereco && ADERECOS[adereco].celular;
  const Computador = adereco && ADERECOS[adereco].computador;
  return (
    <div className={styles.cenario}>
      <div className={styles.fundo}><Raios /></div>
      <div className={styles.voltar}><BotaoVoltar href={voltarHref} rotulo="Voltar para o início" /></div>
      <div className={styles.palco}>
        <div className={styles.arcoCelular}><ArcoLetreiro forma="avisoCelular" placa={placa} /></div>
        <div className={styles.arcoComputador}><ArcoLetreiro forma="avisoComputador" placa={placa} /></div>
        {Computador && <Computador aria-hidden="true" className={styles.aderecoComputador} />}
        <div className={styles.grupo}>
          <div className={`${styles.rosto} ${rosto === "naoEncontrado" ? styles.menor : ""}`}>
            <Lanterninha rosto={rosto} />
          </div>
          {Celular && <Celular aria-hidden="true" className={`${styles.adereco} ${Computador ? styles.soCelular : ""}`} />}
        </div>
      </div>
    </div>
  );
}
