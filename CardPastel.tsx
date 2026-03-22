import Image from 'next/image';
import styles from '../styles.module.css';

interface CardPastelProps {
    nome: string;
    preco: number;
}

export default function CardPastel(props: CardPastelProps) {
    return (
        <div className={styles.card}>
            <Image src="/pastel.png" alt={props.nome} width={100} height={80} />
            <h3>Pastel de {props.nome}</h3>
            <p>R${props.preco.toFixed(2)}</p>
            <button className={styles.botaoComprar}>Comprar</button>
        </div>
    );
}