import { IconeGenero, type Genero } from "../../ui/desenhos/IconeGenero/IconeGenero";
import { Lanterninha, type Rosto } from "../../ui/desenhos/Lanterninha/Lanterninha";
import { MedalhaOscar } from "../../ui/desenhos/MedalhaOscar/MedalhaOscar";
import styles from "./vitrine.module.css";

const HUMORES: Rosto[] = ["feliz", "triste", "ansioso", "entediado", "cansado", "reflexivo"];
const ESTADOS: Rosto[] = ["resultado", "sorteando", "esgotada", "erro", "naoEncontrado"];
const GENEROS: Genero[] = [
  "qualquer", "comedia", "drama", "romance", "acao", "aventura",
  "ficcao", "terror", "suspense", "crime", "faroeste", "mais",
];

export function SecaoDesenhos() {
  return (
    <section className={styles.secao}>
      <h2>Lanterninha, IconeGenero, MedalhaOscar</h2>
      <div className={`${styles.faixaPetroleo} ${styles.desenhos}`}>
        {[...HUMORES, ...ESTADOS].map((rosto) => (
          <Lanterninha key={rosto} rosto={rosto} rotulo={rosto} />
        ))}
      </div>
      <div className={`${styles.faixaPetroleo} ${styles.desenhos}`}>
        {HUMORES.map((rosto) => (
          <Lanterninha key={rosto} rosto={rosto} quepe={false} largura={64} rotulo={rosto} />
        ))}
      </div>
      <div className={`${styles.faixaPetroleo} ${styles.desenhos}`}>
        {GENEROS.map((genero) => (
          <span key={genero} className={styles.icone}>
            <IconeGenero genero={genero} rotulo={genero} />
          </span>
        ))}
        <MedalhaOscar rotulo="Vencedor do Oscar" />
      </div>
    </section>
  );
}
