"use client";

import { Ingresso } from "../../controles/Ingresso/Ingresso";
import { Painel } from "../Painel/Painel";
import styles from "./PainelDuracao.module.css";

import { DURACOES, textoDuracao, type Duracao } from "./duracoes";

export { textoDuracao };
export type { Duracao };

type Props = {
  aberto: boolean;
  valor: Duracao;
  onEscolher: (id: Duracao) => void;
  onFechar: () => void;
};

export function PainelDuracao({ aberto, valor, onEscolher, onFechar }: Props) {
  return (
    <Painel aberto={aberto} titulo="QUANTO TEMPO?" onFechar={onFechar}>
      <div className={styles.grade}>
        {DURACOES.map(({ id, rotulo }) => (
          <Ingresso
            key={id}
            cor={id === valor ? "rosa" : "petroleo"}
            entalhes="quatro"
            pressionado={id === valor}
            onClick={() => onEscolher(id)}
          >
            <span className={styles.rotulo}>{rotulo.toUpperCase()}</span>
          </Ingresso>
        ))}
      </div>
    </Painel>
  );
}
