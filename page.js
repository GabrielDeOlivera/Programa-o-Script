import Linha from "./Linha";
import styles from "./page.module.css";

export default function Tabuleiro() {
  return (
      <div className={styles.container}>
        <h1 className={styles.titulo}>Tabuleiro Dama</h1>
        <div className={styles.tabuleiro}>
          {Array.from({ length: 8 }).map((_, i) => (
              <Linha key={i} indice={i} preta={i % 2 === 1} />
          ))}
        </div>
      </div>
  );
}
