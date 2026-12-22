import styles from "./Raios.module.css";

const RAIO = 2400;
const ponto = (graus: number) => {
  const a = (graus * Math.PI) / 180;
  return `${(RAIO * Math.cos(a)).toFixed(0)} ${(-RAIO * Math.sin(a)).toFixed(0)}`;
};

// Dez fatias de 9° a cada 18°, saindo da base do arco (design: raios de luz do letreiro).
const FATIAS = Array.from({ length: 10 }, (_, k) => `M0 0L${ponto(k * 18)}L${ponto(k * 18 + 9)}Z`);

export function Raios() {
  return (
    <svg aria-hidden="true" viewBox="-720 -500 1440 500" preserveAspectRatio="xMidYMax slice" className={styles.raios}>
      {FATIAS.map((d) => (
        <path key={d} d={d} style={{ fill: "var(--petroleo-claro)" }} />
      ))}
    </svg>
  );
}
