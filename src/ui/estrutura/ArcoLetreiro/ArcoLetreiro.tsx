import { useId, type ReactNode } from "react";
import { MEDIDAS, geometria, type FormaAviso, type FormaLetreiro } from "./geometria";
import styles from "./ArcoLetreiro.module.css";

type Letreiro = {
  forma: FormaLetreiro;
  linhas: [string, string];
  /** Ícone no vão do arco (a Cabine só o passa ao arco alto). */
  children?: ReactNode;
};

type Aviso = {
  forma: FormaAviso;
  /** Texto da placa escura no vão do arco (tela 404). */
  placa?: string;
};

type Props = Letreiro | Aviso;

// Desenho decorativo: o título de verdade é o h1 só para leitores de tela de quem usa o arco.
export function ArcoLetreiro(props: Props) {
  const { forma } = props;
  const m = MEDIDAS[forma];
  const g = geometria(forma);
  const [largura, altura] = m.vista;
  const idVao = `vao-${useId().replaceAll(":", "")}`;
  return (
    <div className={`${styles.arco} ${styles[forma]}`}>
      <svg aria-hidden="true" viewBox={`0 0 ${largura} ${altura}`} className={styles.desenho}>
        <defs>
          <clipPath id={idVao}><path d={g.fundoInterno} /></clipPath>
        </defs>
        <path d={g.fundoExterno} className={styles.moldura} />
        <path d={g.fundoInterno} className={styles.interior} />
        {g.holofote && (
          <g clipPath={`url(#${idVao})`}><path d={g.holofote} className={styles.holofote} /></g>
        )}
        {g.brilho && (
          <g clipPath={`url(#${idVao})`}><path d={g.brilho} className={styles.brilho} /></g>
        )}
        {"placa" in props && props.placa && g.placa && (
          <g clipPath={`url(#${idVao})`}>
            <rect x={g.placa.rect[0]} y={g.placa.rect[1]} width={g.placa.rect[2]} height={g.placa.rect[3]} className={styles.placa} />
            <text x={g.placa.texto[0]} y={g.placa.texto[1]} textAnchor="middle" fontSize={g.placa.texto[2]} className={styles.placaTexto}>{props.placa}</text>
          </g>
        )}
        <path d={g.filete} strokeWidth={m.filete} className={styles.filete} />
        {g.lampadas.map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r={m.raioLampada} strokeWidth={g.aroLampada} className={styles.lampada} />
        ))}
        {"linhas" in props && "linhas" in m && props.linhas.map((texto, i) => (
          <text key={texto} x={m.centroX} y={m.linhas[i].y} textAnchor="middle" fontSize={m.linhas[i].tamanho} className={styles.texto}>
            {texto}
          </text>
        ))}
      </svg>
      {"children" in props && props.children && <div className={styles.icone}>{props.children}</div>}
    </div>
  );
}
