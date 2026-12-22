"use client";

import { useState } from "react";
import { CampoFiltro } from "../../ui/controles/CampoFiltro/CampoFiltro";
import { PainelDuracao, textoDuracao, type Duracao } from "../../ui/paineis/PainelDuracao/PainelDuracao";
import { PainelEpoca, textoEpoca, type Epoca } from "../../ui/paineis/PainelEpoca/PainelEpoca";
import { PainelGenero, type OpcaoGenero } from "../../ui/paineis/PainelGenero/PainelGenero";
import styles from "./vitrine.module.css";

const GENEROS: OpcaoGenero[] = [
  "Ação", "Animação", "Aventura", "Comédia", "Crime", "Documentário", "Drama", "Família", "Fantasia",
  "Faroeste", "Ficção", "Guerra", "História", "Mistério", "Musical", "Romance", "Suspense", "Terror",
].map((rotulo) => ({ id: rotulo, rotulo }));

type Aberto = "genero" | "epoca" | "duracao" | null;

export function SecaoPaineis() {
  const [aberto, setAberto] = useState<Aberto>(null);
  const [genero, setGenero] = useState("Comédia");
  const [epoca, setEpoca] = useState<Epoca>({ modo: "decadas", de: 2000, ate: 2000 });
  const [duracao, setDuracao] = useState<Duracao>("ate120");
  const fechar = () => setAberto(null);

  return (
    <section className={styles.secao}>
      <h2>Painel, PainelGenero, PainelEpoca, PainelDuracao</h2>
      <div className={`${styles.faixaPetroleo} ${styles.campos}`}>
        <CampoFiltro rotulo="Gênero" valor={genero} onClick={() => setAberto("genero")} />
        <CampoFiltro rotulo="Época" valor={textoEpoca(epoca)} onClick={() => setAberto("epoca")} />
        <CampoFiltro rotulo="Duração" valor={textoDuracao(duracao)} onClick={() => setAberto("duracao")} />
      </div>
      <PainelGenero
        aberto={aberto === "genero"}
        generos={GENEROS}
        valor={genero}
        onEscolher={(id) => { setGenero(id); fechar(); }}
        onFechar={fechar}
      />
      <PainelEpoca aberto={aberto === "epoca"} valor={epoca} onUsar={(e) => { setEpoca(e); fechar(); }} onFechar={fechar} />
      <PainelDuracao
        aberto={aberto === "duracao"}
        valor={duracao}
        onEscolher={(id) => { setDuracao(id); fechar(); }}
        onFechar={fechar}
      />
    </section>
  );
}
