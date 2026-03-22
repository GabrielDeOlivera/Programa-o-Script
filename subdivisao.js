import styles from "./subdivisao.module.css"

export default function Subdivisao(props) {
    const tempeca = props.quadradoPreto && (props.linha<3 || props.linha >4);
    const corpeca = props.linha <3 ? "#ff4500" : "#0000ff";
    return (
        <div
            style={{
                width:"80px",
                height:"80px",
                backgroundColor: props.preta ? "#000" : "#fff",
                display: "flex",
                justifyContent: "center",
                alignItems: "center"
            }}>
            {tempeca &&(
                <div style ={{
                    width: "60px",
                    height: "60px",
                    borderRadius: "30px",
                    backgroundColor: corpeca,
                    boxShadow: "2px 2px 5px rgba(0,0,0,0,5)"
                }}/>
            )}
        </div>
    )
}