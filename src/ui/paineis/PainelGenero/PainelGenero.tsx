"use client";

import { Ingresso } from "../../controles/Ingresso/Ingresso";
import { Painel } from "../Painel/Painel";
import styles from "./PainelGenero.module.css";

export type OpcaoGenero = { id: string; rotulo: string };

type Props = {
  aberto: boolean;
  generos: OpcaoGenero[];
  /** id escolhido; "qualquer" quando não há filtro. */
  valor: string;
  onEscolher: (id: string) => void;
  onFechar: () => void;
};

export function PainelGenero({ aberto, generos, valor, onEscolher, onFechar }: Props) {
  const opcoes = [{ id: "qualquer", rotulo: "Qualquer" }, ...generos];
  return (
    <Painel aberto={aberto} titulo="QUE GÊNERO?" larga onFechar={onFechar}>
      <div className={styles.grade}>
        {opcoes.map(({ id, rotulo }) => (
          <Ingresso key={id} cor={id === "qualquer" ? "amarelo" : "rosa"} entalhes="quatro" escolhido={id === valor} onClick={() => onEscolher(id)}>
            <span className={styles.rotulo}>{rotulo.toUpperCase()}</span>
          </Ingresso>
        ))}
      </div>
    </Painel>
  );
}
