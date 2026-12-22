import Ansioso from "./svg/ansioso.svg";
import Cansado from "./svg/cansado.svg";
import Entediado from "./svg/entediado.svg";
import Erro from "./svg/erro.svg";
import Esgotada from "./svg/esgotada.svg";
import Feliz from "./svg/feliz.svg";
import NaoEncontrado from "./svg/nao-encontrado.svg";
import Reflexivo from "./svg/reflexivo.svg";
import Resultado from "./svg/resultado.svg";
import Sorteando from "./svg/sorteando.svg";
import Triste from "./svg/triste.svg";
import styles from "./Lanterninha.module.css";

const humores = { feliz: Feliz, triste: Triste, ansioso: Ansioso, entediado: Entediado, cansado: Cansado, reflexivo: Reflexivo };
const estados = { resultado: Resultado, sorteando: Sorteando, esgotada: Esgotada, erro: Erro, naoEncontrado: NaoEncontrado };
const rostos = { ...humores, ...estados };

export type Rosto = keyof typeof rostos;

type Props = {
  rosto: Rosto;
  /** Sem quepe é o seletor de humor. */
  quepe?: boolean;
  /** Nome acessível; sem ele o desenho é decorativo. */
  rotulo?: string;
  largura?: number; // padrão 120 (92 em "resultado")
};

export function Lanterninha({ rosto, quepe = true, rotulo, largura }: Props) {
  const Desenho = rostos[rosto];
  // Altura/largura da caixa: humor com quepe é mais alto; sem quepe e estados são quadrados.
  const proporcao = quepe && rosto in humores ? 1.2 : 1;
  const tamanho = largura ?? (rosto === "resultado" ? 92 : 120); // 92: tamanho de "resultado" no design
  // Sem quepe, recorta o desenho; com quepe, vale o viewBox do próprio arquivo.
  const recorte = quepe ? {} : { viewBox: "0 0 100 100" };
  const a11y = rotulo ? { role: "img", "aria-label": rotulo } : { "aria-hidden": true };

  return (
    <Desenho
      {...a11y}
      className={`${styles.svg} ${quepe ? "" : styles.semQuepe}`}
      width={tamanho}
      height={tamanho * proporcao}
      {...recorte}
    />
  );
}
