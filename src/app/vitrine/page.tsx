import type { Metadata } from "next";
import { NomeDuplo } from "../../ui/NomeDuplo/NomeDuplo";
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
    </main>
  );
}
