"use client";

import { BotaoSorteio } from "../../ui/controles/BotaoSorteio/BotaoSorteio";
import { BotaoVoltar } from "../../ui/controles/BotaoVoltar/BotaoVoltar";
import { CampoFiltro } from "../../ui/controles/CampoFiltro/CampoFiltro";
import styles from "./vitrine.module.css";

export function SecaoBotoes() {
  return (
    <section className={styles.secao}>
      <h2>BotaoVoltar, CampoFiltro, BotaoSorteio</h2>
      <div className={styles.faixaPetroleo}>
        <div className={styles.voltar}>
          <BotaoVoltar href="/vitrine" rotulo="Voltar para o início" />
        </div>
        <div className={styles.campos}>
          <CampoFiltro rotulo="Época" valor="Qualquer" onClick={() => {}} />
          <CampoFiltro rotulo="Duração" valor="Até 2 horas" onClick={() => {}} />
        </div>
        <div className={styles.campos}>
          <CampoFiltro rotulo="Época" valor="2000 a 2009" onClick={() => {}} />
        </div>
        <BotaoSorteio onClick={() => {}}>SORTEAR 5 FILMES</BotaoSorteio>
      </div>
    </section>
  );
}
