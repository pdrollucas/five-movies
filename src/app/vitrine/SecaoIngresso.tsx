"use client";

import { CORES, Ingresso } from "../../ui/controles/Ingresso/Ingresso";
import { NomeDuplo } from "../../ui/estrutura/NomeDuplo/NomeDuplo";
import styles from "./vitrine.module.css";

export function SecaoIngresso() {
  return (
    <section className={styles.secao}>
      <h2>Ingresso</h2>
      <p>Quatro cantos (botão):</p>
      <div className={styles.grade}>
        {CORES.map((cor) => (
          <Ingresso key={cor} cor={cor} entalhes="quatro" onClick={() => {}}>
            <span className={styles.rotulo}>{cor.toUpperCase()}</span>
          </Ingresso>
        ))}
      </div>
      <p>Cantos de baixo e canhoto (link):</p>
      <div className={styles.ingressoLongo}>
        <Ingresso cor="amarelo" entalhes="baixo" canhoto href="/vitrine">
          <span className={styles.nomeGrande}>
            <NomeDuplo principal="HISTÓRIA" secundario="DO CINEMA" tom="escuro" />
          </span>
          <span>Do expressionismo ao Dogma 95</span>
        </Ingresso>
      </div>
    </section>
  );
}
