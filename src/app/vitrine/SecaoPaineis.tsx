"use client";

import { useState } from "react";
import { CampoFiltro } from "../../ui/controles/CampoFiltro/CampoFiltro";
import { PainelDuracao, textoDuracao, type Duracao } from "../../ui/paineis/PainelDuracao/PainelDuracao";
import { PainelEpoca, textoEpoca, type Epoca } from "../../ui/paineis/PainelEpoca/PainelEpoca";
import { PainelGenero } from "../../ui/paineis/PainelGenero/PainelGenero";
import { rotuloDoGenero, TODOS } from "../generos";
import styles from "./vitrine.module.css";

type Aberto = "genero" | "epoca" | "duracao" | null;

export function SecaoPaineis() {
  const [aberto, setAberto] = useState<Aberto>(null);
  const [genero, setGenero] = useState<number | null>(35);
  const [epoca, setEpoca] = useState<Epoca>({ modo: "decadas", de: 2000, ate: 2000 });
  const [duracao, setDuracao] = useState<Duracao>("ate120");
  const fechar = () => setAberto(null);

  return (
    <section className={styles.secao}>
      <h2>Painel, PainelGenero, PainelEpoca, PainelDuracao</h2>
      <div className={`${styles.faixaPetroleo} ${styles.campos}`}>
        <CampoFiltro rotulo="Gênero" valor={rotuloDoGenero(genero)} onClick={() => setAberto("genero")} />
        <CampoFiltro rotulo="Época" valor={textoEpoca(epoca)} onClick={() => setAberto("epoca")} />
        <CampoFiltro rotulo="Duração" valor={textoDuracao(duracao)} onClick={() => setAberto("duracao")} />
      </div>
      <PainelGenero aberto={aberto === "genero"} generos={TODOS} valor={genero} onEscolher={setGenero} onFechar={fechar} />
      <PainelEpoca aberto={aberto === "epoca"} valor={epoca} onUsar={setEpoca} onFechar={fechar} />
      <PainelDuracao aberto={aberto === "duracao"} valor={duracao} onEscolher={setDuracao} onFechar={fechar} />
    </section>
  );
}
