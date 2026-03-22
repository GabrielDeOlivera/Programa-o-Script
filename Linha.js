import Subdivisao from "@/app/subdivisao";
import styles from "./Linha.module.css"


export default function Linha (props){
    return (
        <div style={{ display: "flex" }}>
            {Array.from({length:8}).map((_,i)=>(
                <Subdivisao
                key={i}
                preta={(i+(props.preta ? 1 : 0)) % 2 ===1}
                linha={props.indice}
                coluna={i}
                quadradoPreto={(i+(props.preta ? 1 : 0)) % 2 ===1}
                />
                    ))}
        </div>
        )
}