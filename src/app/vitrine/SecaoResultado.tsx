"use client";

import { CartaoPoster } from "../../ui/desenhos/CartaoPoster/CartaoPoster";
import { PedidoResumo } from "../../ui/controles/PedidoResumo/PedidoResumo";
import { FaixaAviso } from "../../ui/estrutura/FaixaAviso/FaixaAviso";
import styles from "./vitrine.module.css";

const abrir = () => {};

export function SecaoResultado() {
  return (
    <section className={styles.secao}>
      <h2>CartaoPoster, PedidoResumo, FaixaAviso</h2>
      <div className={`${styles.faixaPetroleo} ${styles.resultado}`}>
        <FaixaAviso>Não achei 5 filmes com até 90 min, então ampliei para 110 min.</FaixaAviso>
        <div className={styles.cartoes}>
          <CartaoPoster titulo="O Auto da Compadecida" ano={2000} duracao="1h44" posterUrl="/vitrine/poster-laranja.svg" onClick={abrir} />
          <CartaoPoster titulo="Chicago" ano={2002} duracao="1h53" posterUrl="/vitrine/poster-azul.svg" oscar onClick={abrir} />
          <CartaoPoster titulo="Filme sem pôster" ano={1931} duracao="2h03" posterUrl={null} onClick={abrir} />
          <PedidoResumo
            forma="vertical"
            mudarHref="/vitrine"
            linhas={[{ texto: "Comédia" }, { texto: "2000 a 2009" }, { texto: "Até 110 min", ampliada: true }]}
          />
        </div>
        <PedidoResumo forma="horizontal" linhas={[{ texto: "Comédia" }, { texto: "2000 a 2009" }, { texto: "até 2 horas" }]} />
      </div>
    </section>
  );
}
