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
import { PainelDuracao, textoDuracao, type Duracao } from "../../ui/paineis/PainelDuracao/PainelDuracao";
import { PainelEpoca, textoEpoca, type Epoca } from "../../ui/paineis/PainelEpoca/PainelEpoca";
import { PainelGenero } from "../../ui/paineis/PainelGenero/PainelGenero";
import { rotuloDoGenero, TODOS } from "../generos";
import { OPCOES, PRINCIPAIS } from "./generos";
import { pedidoDaEscolha } from "./pedido";
import styles from "./page.module.css";

type Aberto = "genero" | "epoca" | "duracao" | null;

export function EscolhaRapida() {
  const router = useRouter();
  // Tudo começa em "Qualquer" (RN03). O gênero é o id do TMDB; null = qualquer.
  const [genero, setGenero] = useState<number | null>(null);
  const [epoca, setEpoca] = useState<Epoca>({ modo: "qualquer" });
  const [duracao, setDuracao] = useState<Duracao>("qualquer");
  const [aberto, setAberto] = useState<Aberto>(null);
  const fechar = () => setAberto(null);

  const principal = PRINCIPAIS.find((g) => g.id === genero);
  // Gênero sem ingresso próprio (vindo de "Mais") marca o "Mais" e mostra o dado no arco.
  const marcado: Genero = genero === null ? "qualquer" : (principal?.icone ?? "mais");

  function escolher(icone: Genero) {
    if (icone === "mais") return setAberto("genero");
    setGenero(PRINCIPAIS.find((g) => g.icone === icone)?.id ?? null);
  }

  const sortear = () => router.push(enderecoDoResultado(pedidoDaEscolha(genero, epoca, duracao)));

  const balcao = (
    <>
      <h2>O que você quer ver?</h2>
      <p aria-live="polite" className={`${styles.escolhido} ${utilidades.soComputador}`}>
        {rotuloDoGenero(genero)}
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
        <CampoFiltro rotulo="Época" valor={textoEpoca(epoca)} onClick={() => setAberto("epoca")} />
        <CampoFiltro rotulo="Duração" valor={textoDuracao(duracao)} onClick={() => setAberto("duracao")} />
      </div>
      <PainelGenero aberto={aberto === "genero"} generos={TODOS} valor={genero} onEscolher={setGenero} onFechar={fechar} />
      <PainelEpoca aberto={aberto === "epoca"} valor={epoca} onUsar={setEpoca} onFechar={fechar} />
      <PainelDuracao aberto={aberto === "duracao"} valor={duracao} onEscolher={setDuracao} onFechar={fechar} />
    </Cabine>
  );
}
