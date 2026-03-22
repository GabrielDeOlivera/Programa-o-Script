import Image from 'next/image';
import styles from '../styles.module.css';

interface CardPastelEsgotadoProps {
    nome: string;
}

export default function CardPastelEsgotado(props: CardPastelEsgotadoProps) {
    return (
        <div className={styles.cardEsgotado}>
            <Image src="/pastel.png" alt={props.nome} width={100} height={80} style={{ opacity: 0.5 }} />
            <h3>Pastel de {props.nome}</h3>
            <p style={{ color: 'red' }}>ESGOTADO</p>
            <button disabled className={styles.botaoIndisponivel}>Não disponível</button>
        </div>
    );
}