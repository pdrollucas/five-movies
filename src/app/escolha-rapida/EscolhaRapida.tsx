"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { enderecoDoResultado } from "../enderecos";
import utilidades from "../../styles/utilidades.module.css";
import { BotaoSorteio } from "../../ui/controles/BotaoSorteio/BotaoSorteio";
import { CampoFiltro } from "../../ui/controles/CampoFiltro/CampoFiltro";
import { GradeGeneros } from "../../ui/controles/GradeGeneros/GradeGeneros";
import { IconeGenero, type Genero } from "../../ui/desenhos/IconeGenero/IconeGenero";
import { Cabine } from "../../ui/estrutura/Cabine/Cabine";
import { textoDuracao, type Duracao } from "../../ui/paineis/PainelDuracao/PainelDuracao";
import { textoEpoca, type Epoca } from "../../ui/paineis/PainelEpoca/PainelEpoca";
import { OPCOES, PRINCIPAIS } from "./generos";
import { pedidoDaEscolha } from "./pedido";
import styles from "./page.module.css";

export function EscolhaRapida() {
  const router = useRouter();
  // Tudo começa em "Qualquer" (RN03). O gênero é o id do TMDB; null = qualquer.
  const [genero, setGenero] = useState<number | null>(null);
  const [epoca] = useState<Epoca>({ modo: "qualquer" });
  const [duracao] = useState<Duracao>("qualquer");

  const principal = PRINCIPAIS.find((g) => g.id === genero);
  // Gênero sem ingresso próprio (vindo de "Mais") marca o "Mais" e mostra o dado no arco.
  const marcado: Genero = genero === null ? "qualquer" : (principal?.icone ?? "mais");

  // "Mais", Época e Duração abrem os painéis no passo 15.
  const abrirPainel = () => {};
  function escolher(icone: Genero) {
    if (icone === "mais") return abrirPainel();
    setGenero(PRINCIPAIS.find((g) => g.icone === icone)?.id ?? null);
  }

  const sortear = () => router.push(enderecoDoResultado(pedidoDaEscolha(genero, epoca, duracao)));

  const balcao = (
    <>
      <h2>O que você quer ver?</h2>
      <p aria-live="polite" className={`${styles.escolhido} ${utilidades.soComputador}`}>
        {principal?.rotulo ?? "Qualquer"}
      </p>
    </>
  );

  return (
    <Cabine
      titulo={["ESCOLHA", "RÁPIDA"]}
      voltarHref="/"
      balcao={balcao}
      icone={<IconeGenero genero={principal?.icone ?? "qualquer"} />}
      rodape={<BotaoSorteio onClick={sortear}>SORTEAR 5 FILMES</BotaoSorteio>}
    >
      <GradeGeneros opcoes={OPCOES} escolhido={marcado} onEscolher={escolher} />
      <div className={styles.campos}>
        <CampoFiltro rotulo="Época" valor={textoEpoca(epoca)} onClick={abrirPainel} />
        <CampoFiltro rotulo="Duração" valor={textoDuracao(duracao)} onClick={abrirPainel} />
      </div>
    </Cabine>
  );
}
