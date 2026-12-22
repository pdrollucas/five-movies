"use client";

import { Ingresso } from "../../controles/Ingresso/Ingresso";
import { Painel } from "../Painel/Painel";
import styles from "./PainelDuracao.module.css";

export const DURACOES = [
  { id: "qualquer", rotulo: "Qualquer" },
  { id: "ate90", rotulo: "Até 90 min" },
  { id: "ate120", rotulo: "Até 2 horas" },
  { id: "ate150", rotulo: "Até 2h30" },
] as const;
export type Duracao = (typeof DURACOES)[number]["id"];

export const textoDuracao = (id: Duracao) => DURACOES.find((d) => d.id === id)?.rotulo ?? "";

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
