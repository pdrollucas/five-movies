import { IconeGenero, type Genero } from "../../desenhos/IconeGenero/IconeGenero";
import { Ingresso } from "../Ingresso/Ingresso";
import styles from "./GradeGeneros.module.css";

export type OpcaoGrade = { icone: Genero; rotulo: string };

type Props = {
  opcoes: OpcaoGrade[];
  escolhido: Genero;
  onEscolher: (icone: Genero) => void;
};

/** Ingressos de gênero com ícone; a grade ocupa a altura que o pai der. */
export function GradeGeneros({ opcoes, escolhido, onEscolher }: Props) {
  return (
    <div role="group" aria-label="Gênero" className={styles.grade}>
      {opcoes.map(({ icone, rotulo }) => (
        <Ingresso key={icone} cor="rosa" entalhes="quatro" escolhido={icone === escolhido} onClick={() => onEscolher(icone)}>
          <span className={styles.opcao}>
            <span className={styles.icone}><IconeGenero genero={icone} /></span>
            <span className={styles.rotulo}>{rotulo}</span>
          </span>
        </Ingresso>
      ))}
    </div>
  );
}
