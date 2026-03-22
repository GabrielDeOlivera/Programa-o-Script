import listaProdutos from "../../data/listaProdutos";
import CardPastel from "./components/CardPastel";
import CardPastelEsgotado from "./components/CardPastelEsgotado";
import If from "./components/If";

export default function PaginaProdutos() {
  
  const estoque: any = {
    "Carne": 10, "Frango": 4, "Queijo": 0, "Pizza": 10,
    "Chocolate": 30, "Bacon": 0, "Brócolis": 0, "Pistache": 4, "Vento": 10
  };

  return (
    <main style={{ padding: '40px', fontFamily: 'sans-serif' }}>
      <div style={{ backgroundColor: '#c5e0b4', padding: '10px', textAlign: 'center', marginBottom: '30px' }}>
        <h2 style={{ margin: 0 }}>😋 SABOR INTENSO 🌯</h2>
      </div>

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(3, 1fr)', 
        gap: '30px', 
        justifyItems: 'center' 
      }}>
        {listaProdutos.map((p: any) => (
          <div key={p.id}>
            {/* Se o stock for maior que 0, mostra o card normal */}
            <If test={estoque[p.nome] > 0}>
              <CardPastel nome={p.nome} preco={p.preco} />
            </If>
            
            {/* Se o stock for 0, mostra o card de esgotado */}
            <If test={estoque[p.nome] === 0}>
              <CardPastelEsgotado nome={p.nome} />
            </If>
          </div>
        ))}
      </div>
    </main>
  );
}