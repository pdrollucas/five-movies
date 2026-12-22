import utilidades from "../../../styles/utilidades.module.css";
import { Dado } from "../../desenhos/Dado/Dado";
import styles from "./BotaoSorteio.module.css";

type Props = {
  children: string;
  onClick: () => void;
  /** Canhoto com o dado: "computador" só o mostra a partir de 1024 px. */
  dado?: "sempre" | "computador";
};

export function BotaoSorteio({ children, onClick, dado = "sempre" }: Props) {
  return (
    <button type="button" onClick={onClick} className={styles.botao}>
      <span className={styles.texto}>{children}</span>
      <span className={`${styles.canhoto} ${dado === "computador" ? utilidades.soComputador : ""}`}>
        <Dado pontos={5} fundo="tinta" ponto="amarelo" />
      </span>
    </button>
  );
}
