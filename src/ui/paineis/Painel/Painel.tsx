"use client";

import { useEffect, useRef, type MouseEvent, type ReactNode } from "react";
import styles from "./Painel.module.css";

type Props = {
  aberto: boolean;
  titulo: string;
  /** Nome acessível, quando difere do título visível. */
  rotuloAcessivel?: string;
  larga?: boolean;
  onFechar: () => void;
  children: ReactNode;
};

// O clique no fundo chega com o próprio <dialog> como alvo; o padding também, então confere as coordenadas.
function foraDaCaixa(e: MouseEvent<HTMLDialogElement>, el: HTMLDialogElement) {
  // Clique de teclado num botão filho chega com coordenadas 0,0: só vale quando o alvo é o próprio <dialog>.
  if (e.target !== el) return false;
  const r = el.getBoundingClientRect();
  return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
}

// <dialog> modal: o navegador cuida de Esc, foco preso e devolução do foco ao botão de origem.
export function Painel({ aberto, titulo, rotuloAcessivel, larga, onFechar, children }: Props) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialogo = ref.current;
    if (!dialogo) return;
    if (aberto && !dialogo.open) dialogo.showModal();
    if (!aberto && dialogo.open) dialogo.close();
  }, [aberto]);

  return (
    <dialog
      ref={ref}
      aria-label={rotuloAcessivel ?? titulo}
      className={larga ? `${styles.painel} ${styles.larga}` : styles.painel}
      onClose={onFechar}
      onClick={(e) => foraDaCaixa(e, e.currentTarget) && e.currentTarget.close()}
    >
      <div className={styles.cabecalho}>
        <h2 className={styles.titulo}>{titulo}</h2>
        <button type="button" aria-label="Fechar" onClick={onFechar} className={styles.fechar}>
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20">
            <path d="M3 3l14 14M17 3L3 17" />
          </svg>
        </button>
      </div>
      {children}
    </dialog>
  );
}
