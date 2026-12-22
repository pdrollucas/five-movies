import Link from "next/link";
import { BotaoSecundario } from "../../ui/controles/BotaoSecundario/BotaoSecundario";
import { PedidoResumo } from "../../ui/controles/PedidoResumo/PedidoResumo";
import { DadosSorteando } from "../../ui/desenhos/DadosSorteando/DadosSorteando";
import styles from "./vitrine.module.css";

export function SecaoAviso() {
  return (
    <section className={styles.secao}>
      <h2>DadosSorteando, BotaoSecundario, TelaAviso</h2>
      <div className={`${styles.faixaPetroleo} ${styles.resultado}`}>
        <DadosSorteando>
          <PedidoResumo forma="vertical" linhas={[{ texto: "Comédia" }, { texto: "2000 a 2009" }, { texto: "Até 2 horas" }]} />
        </DadosSorteando>
        <div className={styles.rodapeDemo}>
          <BotaoSecundario href="/vitrine">Cancelar</BotaoSecundario>
        </div>
      </div>
      <p>
        <Link href="/vitrine/aviso/esgotada" className={styles.atalho}>Lista esgotada</Link>{" · "}
        <Link href="/vitrine/aviso/erro" className={styles.atalho}>Erro</Link>{" · "}
        <Link href="/vitrine/aviso/404" className={styles.atalho}>Não encontrada</Link>
      </p>
    </section>
  );
}
