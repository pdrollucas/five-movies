/** Círculo vermelho com a seta branca: canhoto do Ingresso e atalho "MUDAR". */
export function Seta({ tamanho }: { tamanho: number }) {
  return (
    <svg aria-hidden="true" width={tamanho} height={tamanho} viewBox="0 0 26 26">
      <circle cx="13" cy="13" r="13" style={{ fill: "var(--vermelho)" }} />
      <path d="M10.5 7.5L16 13l-5.5 5.5" style={{ fill: "none", stroke: "var(--branco)", strokeWidth: 2.6 }} />
    </svg>
  );
}
