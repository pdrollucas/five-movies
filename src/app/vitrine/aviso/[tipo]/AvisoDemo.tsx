"use client";

import { Ingresso } from "../../../../ui/controles/Ingresso/Ingresso";
import { BotaoSecundario } from "../../../../ui/controles/BotaoSecundario/BotaoSecundario";
import { BotaoSorteio } from "../../../../ui/controles/BotaoSorteio/BotaoSorteio";
import { PedidoResumo } from "../../../../ui/controles/PedidoResumo/PedidoResumo";
import { TelaAviso } from "../../../../ui/estrutura/TelaAviso/TelaAviso";
import styles from "../../vitrine.module.css";

const nada = () => {};

// Cliente porque o botão principal recebe um onClick de exemplo.
export function AvisoDemo({ tipo }: { tipo: string }) {
  const voltar = "/vitrine";
  if (tipo === "esgotada") {
    return (
      <TelaAviso
        rosto="esgotada" adereco="esgotado" titulo="ACABARAM OS FILMES" voltarHref={voltar}
        texto="Todos os filmes deste pedido já foram sorteados. Se recomeçar a lista, eles podem voltar."
        acoes={<><BotaoSorteio onClick={nada} dado="computador">RECOMEÇAR A LISTA</BotaoSorteio><BotaoSecundario href={voltar}>Mudar o pedido</BotaoSecundario></>}
      >
        <PedidoResumo forma="horizontal" linhas={[{ texto: "Comédia" }, { texto: "2000 a 2009" }, { texto: "até 2 horas" }]} />
      </TelaAviso>
    );
  }
  if (tipo === "erro") {
    return (
      <TelaAviso
        rosto="erro" adereco="filme" titulo="A SESSÃO PAROU" voltarHref={voltar}
        texto="Não consegui buscar os filmes. Confira sua internet e tente de novo."
        acoes={<><BotaoSorteio onClick={nada} dado="computador">TENTAR DE NOVO</BotaoSorteio><BotaoSecundario href={voltar}>Voltar para o início</BotaoSecundario></>}
      />
    );
  }
  if (tipo === "404") {
    return (
      <TelaAviso
        rosto="naoEncontrado" placa="SALA 404" titulo="SALA ERRADA" voltarHref={voltar}
        texto="Esta página não existe ou mudou de endereço."
        acoes={
          <Ingresso cor="amarelo" entalhes="laterais" canhoto="computador" href={voltar}>
            <span className={styles.tituloBotao}>VOLTAR PARA O INÍCIO</span>
          </Ingresso>
        }
      />
    );
  }
  return null;
}
