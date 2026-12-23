import styles from "./NomeDuplo.module.css";

type Props = {
  principal: string;
  secundario: string;
  /** "claro": tudo creme (sobre o arco). "escuro": tinta e vermelho (sobre ingresso). */
  tom: "claro" | "escuro";
  /** A palavra pequena vem antes da grande ("ESCOLHA RÁPIDA", "PELO HUMOR"). */
  secundarioAntes?: boolean;
};

// O tamanho vem do font-size do pai: a palavra principal é 1em e a secundária é proporcional
// (0,38 por padrão; o pai pode trocar com a variável CSS --nome-duplo-secundario).
// A ordem no DOM é a ordem de leitura, por isso não uso row-reverse.
export function NomeDuplo({ principal, secundario, tom, secundarioAntes }: Props) {
  const grande = <span className={styles.principal}>{principal}</span>;
  const pequena = <span className={styles.secundario}>{secundario}</span>;
  return (
    <span className={`${styles.nome} ${styles[tom]}`}>
      {secundarioAntes ? <>{pequena}{grande}</> : <>{grande}{pequena}</>}
    </span>
  );
}
