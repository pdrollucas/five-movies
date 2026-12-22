import type { Metadata } from "next";
import Link from "next/link";
import { ArcoLetreiro } from "../../ui/estrutura/ArcoLetreiro/ArcoLetreiro";
import { NomeDuplo } from "../../ui/estrutura/NomeDuplo/NomeDuplo";
import { SecaoAviso } from "./SecaoAviso";
import { SecaoBotoes } from "./SecaoBotoes";
import { SecaoDesenhos } from "./SecaoDesenhos";
import { SecaoIngresso } from "./SecaoIngresso";
import { SecaoPaineis } from "./SecaoPaineis";
import { SecaoResultado } from "./SecaoResultado";
import styles from "./vitrine.module.css";

// Página interna para ver cada componente isolado; cresce a cada passo da fase de componentes.
export const metadata: Metadata = { title: "Vitrine", robots: { index: false, follow: false } };

export default function Vitrine() {
  return (
    <main className={styles.pagina}>
      <h1>Vitrine</h1>
      <section className={styles.secao}>
        <h2>NomeDuplo</h2>
        <div className={`${styles.amostra} ${styles.fundoIngresso}`}>
          <span className={styles.nomeGrande}>
            <NomeDuplo principal="HISTÓRIA" secundario="DO CINEMA" tom="escuro" />
          </span>
        </div>
        <div className={`${styles.amostra} ${styles.fundoIngresso}`}>
          <span className={styles.nomeGrande}>
            <NomeDuplo principal="HUMOR" secundario="PELO" tom="escuro" secundarioAntes />
          </span>
        </div>
        <div className={styles.amostra}>
          <span className={styles.nomeGrande}>
            <NomeDuplo principal="RÁPIDA" secundario="ESCOLHA" tom="claro" secundarioAntes />
          </span>
        </div>
      </section>
      <section className={styles.secao}>
        <h2>ArcoLetreiro</h2>
        <div className={styles.arcoLargo}>
          <ArcoLetreiro forma="largo" linhas={["ESCOLHA", "RÁPIDA"]} />
        </div>
        <div className={styles.arcoAlto}>
          <ArcoLetreiro forma="alto" linhas={["ESCOLHA", "RÁPIDA"]}>
            <svg viewBox="0 0 48 48" aria-hidden="true">
              <circle cx="24" cy="24" r="20" fill="var(--laranja)" />
            </svg>
          </ArcoLetreiro>
        </div>
      </section>
      <SecaoIngresso />
      <SecaoBotoes />
      <SecaoPaineis />
      <SecaoDesenhos />
      <SecaoResultado />
      <SecaoAviso />
      <p className={styles.secao}>
        <Link href="/vitrine/cabine" className={styles.atalho}>Cabine (tela cheia)</Link>
      </p>
    </main>
  );
}
