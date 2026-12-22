import Image from "next/image";
import { MedalhaOscar } from "../MedalhaOscar/MedalhaOscar";
import SemPoster from "./sem-poster.svg";
import styles from "./CartaoPoster.module.css";

type Props = {
  titulo: string;
  ano: number;
  /** Duração já formatada, como "1h44". */
  duracao: string;
  posterUrl: string | null;
  oscar?: boolean;
  onClick: () => void;
};

export function CartaoPoster({ titulo, ano, duracao, posterUrl, oscar, onClick }: Props) {
  const detalhe = `${ano}, ${duracao}`;
  const rotulo = `${titulo}, ${detalhe}${oscar ? ", vencedor do Oscar de Melhor Filme" : ""}`;
  return (
    <button type="button" onClick={onClick} aria-label={rotulo} className={styles.cartao}>
      <span className={styles.moldura}>
        {posterUrl ? (
          <span className={styles.poster}>
            {/* Direto do TMDB, sem a otimização de imagens da Vercel (CLAUDE.md). */}
            <Image src={posterUrl} alt="" fill unoptimized sizes="(min-width: 1024px) 15vw, 30vw" />
          </span>
        ) : (
          <span className={`${styles.poster} ${styles.vazio}`}>
            <SemPoster aria-hidden="true" className={styles.semPoster} />
            Sem pôster {/* RN29 */}
          </span>
        )}
        {oscar && (
          <span className={styles.medalha}><MedalhaOscar largura={42} /></span>
        )}
      </span>
      <span className={styles.texto}>
        <strong className={styles.titulo}>{titulo}</strong>
        <span className={styles.detalhe}>{detalhe}</span>
      </span>
    </button>
  );
}
