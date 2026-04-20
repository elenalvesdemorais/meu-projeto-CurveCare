import React from 'react';
import {useNavigate} from 'react-router-dom'
import Card from '../../components/principal/Card';
import './Produtos.css'    
import imgcintaPós from '../../assets/imgCintaPós.jpg'
import imgMeiaAntitrombo from '../../assets/imgMeiaAntitrombo.jpg'
import imgPlacaTala from '../../assets/imgPlacaTala.jpg'
import imgCintaModeladora from '../../assets/imgCintaModeladora.jpg'

function Produtos() {
    const navigate = useNavigate();
    const irParaAgendar = () => {
        navigate('/agendar');
    }

    const listaProdutos = [
        {
        id: 1,
        titulo: "Cinta Modeladora Diária",
        preco: "159,90",
        categoria: "Modeladores",
        descricao: "Conforto e qualidade para uso no dia a dia.",
        imagem: imgCintaModeladora
    },
    {
        id: 2,
        titulo: "Cinta Pós-Cirúgica Lipo",
        preco: "289,90",
        categoria: "Pós-Operatório",
        descricao: "Modelagem eficiente para recuperação segura.",
        imagem: imgcintaPós
    },
    {
        id: 3,
        titulo: "Meia Antitrombo Pré e Pós-Cirúgico",
        preco: "170,00",
        categoria: "Serviços Estéticos",
        descricao: "Projetado para previnir a Trombose Venosa Profunda(TVP).",
        imagem: imgMeiaAntitrombo
    },
    {
        id: 4,
        titulo: "Placa Tala Pós-Cirúrgica Flexível",
        preco: "66,30",
        categoria: "Serviços Estéticos",
        descricao: "Foco em redução de medidas e autoestima",
        imagem: imgPlacaTala
    }
];

return (
    <main className="produtos-page">
        <div
        className="produtos-header">
            <h1>Nossa Vitrine</h1>
            <p>Produtos e serviços CurveCare para sua melhor versão.</p>
        </div>

        {/*grid que organiza a exibição dos cards */}
        <div
        className="produtos-grid"> {/*mapeamento das lista para transformar cada objeto 'produto' em um componente card*/}
            {listaProdutos.map((produto) =>
            (
                <Card
                key={produto.id} 
                titulo={produto.titulo}
                preco={produto.preco}
                categoria={produto.categoria}
                descricao={produto.descricao}
                imagem={produto.imagem}
                cliqueBotao={irParaAgendar}
                />
            ))}
        </div>
    </main>
  );
}

export default Produtos;