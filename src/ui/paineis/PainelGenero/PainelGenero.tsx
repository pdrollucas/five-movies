"use client";

import { Ingresso } from "../../controles/Ingresso/Ingresso";
import { Painel } from "../Painel/Painel";
import styles from "./PainelGenero.module.css";

/** id é o do TMDB. */
export type OpcaoGenero = { id: number; rotulo: string };

type Props = {
  aberto: boolean;
  generos: OpcaoGenero[];
  /** id escolhido; null quando não há filtro ("Qualquer"). */
  valor: number | null;
  /** Escolher também fecha o painel. */
  onEscolher: (id: number | null) => void;
  onFechar: () => void;
};

export function PainelGenero({ aberto, generos, valor, onEscolher, onFechar }: Props) {
  const opcoes = [{ id: null, rotulo: "Qualquer" }, ...generos];
  return (
    <Painel aberto={aberto} titulo="QUE GÊNERO?" larga onFechar={onFechar}>
      <div className={styles.grade}>
        {opcoes.map(({ id, rotulo }) => (
          <Ingresso
            key={id ?? "qualquer"}
            cor={id === null ? "amarelo" : "rosa"}
            entalhes="quatro"
            escolhido={id === valor}
            onClick={() => { onEscolher(id); onFechar(); }}
          >
            <span className={styles.rotulo}>{rotulo.toUpperCase()}</span>
          </Ingresso>
        ))}
      </div>
    </Painel>
  );
}
