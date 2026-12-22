export type CorDado = "tinta" | "amarelo" | "laranja" | "azul" | "menta" | "rosa";

// Posições dos pontos no dado de 30x30; cada dado reaproveita as do anterior.
const [A, B, C, D, E] = [[8.5, 8.5], [21.5, 8.5], [15, 15], [8.5, 21.5], [21.5, 21.5]];
const PONTOS: Record<1 | 2 | 3 | 4 | 5, number[][]> = {
  1: [C],
  2: [A, E],
  3: [A, C, E],
  4: [A, B, D, E],
  5: [A, B, C, D, E],
};

type Props = {
  pontos: 1 | 2 | 3 | 4 | 5;
  fundo: CorDado;
  /** Cor dos pontos; tinta por padrão. */
  ponto?: CorDado;
  tamanho?: number;
};

export function Dado({ pontos, fundo, ponto = "tinta", tamanho = 32 }: Props) {
  return (
    <svg aria-hidden="true" width={tamanho} height={tamanho} viewBox="0 0 30 30">
      <rect width="30" height="30" rx="7" style={{ fill: `var(--${fundo})` }} />
      <g style={{ fill: `var(--${ponto})` }}>
        {PONTOS[pontos].map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="3" />
        ))}
      </g>
    </svg>
  );
}
