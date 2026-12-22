import Medalha from "./medalha-oscar.svg";
import styles from "./MedalhaOscar.module.css";

type Props = {
  /** Nome acessível; sem ele a medalha é decorativa. */
  rotulo?: string;
  largura?: number;
};

export function MedalhaOscar({ rotulo, largura = 42 }: Props) {
  const a11y = rotulo ? { role: "img", "aria-label": rotulo } : { "aria-hidden": true };
  return <Medalha {...a11y} className={styles.svg} width={largura} />;
}
