"use client";

import { Ingresso } from "../../controles/Ingresso/Ingresso";
import { Painel } from "../Painel/Painel";
import styles from "./PainelEpoca.module.css";
import { DECADAS, rotuloUsar, textoEpoca, useDecadas, type Epoca } from "./useDecadas";

export { textoEpoca };
export type { Epoca };

type Props = {
  aberto: boolean;
  valor: Epoca;
  /** Usar também fecha o painel. */
  onUsar: (epoca: Epoca) => void;
  onFechar: () => void;
};

const MODOS = [
  { modo: "qualquer", legenda: "Todas as épocas" },
  { modo: "recentes", legenda: "Últimos 5 anos" },
  { modo: "cartaz", legenda: "Nos cinemas do Brasil" }, // RN16: substitui a escolha de décadas
] as const;

function Conteudo({ valor, onUsar, onFechar }: Omit<Props, "aberto">) {
  const { epoca, tocarDecada, escolherModo } = useDecadas(valor);
  return (
    <>
      <div className={styles.modos}>
        {MODOS.map(({ modo, legenda }) => (
          <Ingresso
            key={modo}
            cor="amarelo"
            entalhes="quatro"
            escolhido={epoca.modo === modo}
            onClick={() => escolherModo(modo)}
          >
            <span className={styles.modo}>
              <strong className={styles.titulo}>{textoEpoca({ modo }).toUpperCase()}</strong>
              <span className={styles.legenda}>{legenda}</span>
            </span>
          </Ingresso>
        ))}
      </div>
      <h3 className={styles.chamada}>Ou escolha as décadas</h3>
      <p className={styles.dica}>Toque na primeira e na última.</p>
      <div className={styles.decadas}>
        {DECADAS.map((ano) => {
          const ativo = epoca.modo === "decadas" && ano >= epoca.de && ano <= epoca.ate;
          return (
            <Ingresso key={ano} cor="rosa" entalhes="quatro" escolhido={ativo} onClick={() => tocarDecada(ano)}>
              <span className={styles.ano}>{ano}</span>
            </Ingresso>
          );
        })}
      </div>
      <div className={styles.usar}>
        <Ingresso cor="amarelo" entalhes="laterais" onClick={() => { onUsar(epoca); onFechar(); }}>
          <span className={styles.usarTexto}>{rotuloUsar(epoca)}</span>
        </Ingresso>
      </div>
    </>
  );
}

// O conteúdo só existe com o painel aberto: cada abertura recomeça do valor atual.
export function PainelEpoca({ aberto, valor, onUsar, onFechar }: Props) {
  return (
    <Painel aberto={aberto} titulo="DE QUE ÉPOCA?" rotuloAcessivel="Escolher a época" onFechar={onFechar}>
      {aberto && <Conteudo valor={valor} onUsar={onUsar} onFechar={onFechar} />}
    </Painel>
  );
}
