import { useId, type ReactNode } from "react";
import { MEDIDAS, geometria, type Forma } from "./geometria";
import styles from "./ArcoLetreiro.module.css";

type Props = {
  forma: Forma;
  linhas: [string, string];
  /** Ícone no vão do arco (a Cabine só o passa ao arco alto). */
  children?: ReactNode;
};

// Desenho decorativo: o título de verdade fica no h1 da Cabine.
export function ArcoLetreiro({ forma, linhas, children }: Props) {
  const m = MEDIDAS[forma];
  const g = geometria(forma);
  const [largura, altura] = m.vista;
  const idVao = `vao-${useId().replaceAll(":", "")}`;
  return (
    <div className={`${styles.arco} ${styles[forma]}`}>
      <svg aria-hidden="true" viewBox={`0 0 ${largura} ${altura}`} className={styles.desenho}>
        {g.holofote && (
          <defs>
            <clipPath id={idVao}><path d={g.fundoInterno} /></clipPath>
          </defs>
        )}
        <path d={g.fundoExterno} className={styles.moldura} />
        <path d={g.fundoInterno} className={styles.interior} />
        {g.holofote && (
          <g clipPath={`url(#${idVao})`}><path d={g.holofote} className={styles.holofote} /></g>
        )}
        <path d={g.filete} strokeWidth={m.filete} className={styles.filete} />
        {g.lampadas.map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r={m.raioLampada} strokeWidth={g.aroLampada} className={styles.lampada} />
        ))}
        {linhas.map((texto, i) => (
          <text key={texto} x={m.centroX} y={m.linhas[i].y} textAnchor="middle" fontSize={m.linhas[i].tamanho} className={styles.texto}>
            {texto}
          </text>
        ))}
      </svg>
      {children && <div className={styles.icone}>{children}</div>}
    </div>
  );
}
