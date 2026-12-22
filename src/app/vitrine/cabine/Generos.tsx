"use client";

import { Ingresso } from "../../../ui/controles/Ingresso/Ingresso";
import styles from "../vitrine.module.css";

const GENEROS = ["QUALQUER", "COMÉDIA", "DRAMA", "ROMANCE", "AÇÃO", "AVENTURA", "FICÇÃO", "TERROR", "SUSPENSE", "CRIME", "FAROESTE", "MAIS"];

export function Generos() {
  return (
    <div role="group" aria-label="Gênero" className={styles.generos}>
      {GENEROS.map((nome, i) => (
        <Ingresso key={nome} cor={i === 1 ? "rosa" : "petroleo"} entalhes="quatro" onClick={() => {}} pressionado={i === 1}>
          <span className={styles.rotulo}>{nome}</span>
        </Ingresso>
      ))}
    </div>
  );
}
