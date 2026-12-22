import Acao from "./svg/acao.svg";
import Aventura from "./svg/aventura.svg";
import Comedia from "./svg/comedia.svg";
import Crime from "./svg/crime.svg";
import Drama from "./svg/drama.svg";
import Faroeste from "./svg/faroeste.svg";
import Ficcao from "./svg/ficcao.svg";
import Mais from "./svg/mais.svg";
import Qualquer from "./svg/qualquer.svg";
import Romance from "./svg/romance.svg";
import Suspense from "./svg/suspense.svg";
import Terror from "./svg/terror.svg";
import styles from "./IconeGenero.module.css";

const icones = {
  qualquer: Qualquer, comedia: Comedia, drama: Drama, romance: Romance, acao: Acao, aventura: Aventura,
  ficcao: Ficcao, terror: Terror, suspense: Suspense, crime: Crime, faroeste: Faroeste, mais: Mais,
};

export type Genero = keyof typeof icones;

type Props = {
  genero: Genero;
  /** Nome acessível; sem ele o ícone é decorativo (o texto do gênero vem ao lado). */
  rotulo?: string;
};

/** Ocupa o tamanho do elemento pai. */
export function IconeGenero({ genero, rotulo }: Props) {
  const Icone = icones[genero];
  const a11y = rotulo ? { role: "img", "aria-label": rotulo } : { "aria-hidden": true };
  return <Icone {...a11y} className={styles.svg} />;
}
