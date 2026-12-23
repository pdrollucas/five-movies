import type { ComponentProps } from "react";
import { enderecoDoResultado } from "./enderecos";
import { Atalho } from "../ui/controles/Atalho/Atalho";
import { Porta } from "../ui/controles/Porta/Porta";
import { Fachada } from "../ui/estrutura/Fachada/Fachada";
import styles from "./page.module.css";

const PORTAS: ComponentProps<typeof Porta>[] = [
  {
    href: "/historia", cor: "amarelo", entalhes: "baixo",
    nome: { principal: "HISTÓRIA", secundario: "DO CINEMA" }, descricao: "Do expressionismo ao Dogma 95",
  },
  {
    href: "/escolha-rapida", cor: "rosa", entalhes: "quatro",
    nome: { principal: "RÁPIDA", secundario: "ESCOLHA", secundarioAntes: true }, descricao: "Gênero, época e duração",
  },
  {
    href: "/humor", cor: "menta", entalhes: "quatro",
    nome: { principal: "HUMOR", secundario: "PELO", secundarioAntes: true }, descricao: "Conte como você está",
  },
];

// Os atalhos sorteiam na hora (RN23).
const ATALHOS: ComponentProps<typeof Atalho>[] = [
  { href: enderecoDoResultado({ novidades: true }), titulo: "Novidades", descricao: "Últimos 12 meses" },
  { href: enderecoDoResultado({ colecao: "oscar" }), titulo: "Vencedores do Oscar", descricao: "Melhor Filme" },
];

export default function Inicio() {
  return (
    <div className={styles.tela}>
      <Fachada titulo={["CINCO", "FILMES"]} balcao="Retire seu ingresso para hoje" sobreHref="/sobre" />
      <main className={styles.conteudo}>
        <div className={styles.portas}>
          {PORTAS.map((porta) => <Porta key={porta.href} {...porta} />)}
        </div>
        <div className={styles.rodape}>
          <p className={styles.chamada}>Com pressa? Sorteie direto de uma lista.</p>
          <div className={styles.atalhos}>
            {ATALHOS.map((atalho) => <Atalho key={atalho.href} {...atalho} />)}
          </div>
        </div>
      </main>
    </div>
  );
}
