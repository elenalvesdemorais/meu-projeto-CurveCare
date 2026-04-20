import React from 'react';
import {useNavigate} from 'react-router-dom'
import './Estetica.css'; 
import imgMassagem from '../../assets/imgMassagem.jpg' 
import imgDrenagem from '../../assets/imgDrenagem.jpg'

 function Estetica() {
    const navigate = useNavigate();
  const servicos = [
    {
      id: 1,
      nome: "Drenagem Linfática",
      descricao: "Técnica especializada para redução de inchaço, melhora da circulação e auxílio no pós-operatório.",
      preco: "R$ 120,00",
      imagem: imgDrenagem
    },
    {
      id: 2,
      nome: "Massagem Modeladora",
      descricao: "Foco na redução de medidas, contorno corporal e melhora da textura da pele e autoestima.",
      preco: "R$ 140,00",
      imagem: imgMassagem 
    }
  ];

  return (
    <div className="container-pagina">
      <header className="estetica-header">
        <h1 className="titulo-secao">Estética e Bem-Estar</h1>
        <p className="subtitulo-secao">
          Procedimentos exclusivos para realçar sua beleza natural.
        </p>
      </header>

      <div className="grid-cards">
        {servicos.map((servico) => (
          <div key={servico.id} className="card-item">
            <div className="card-image-wrapper">
              <img src={servico.imagem} alt={servico.nome} />
            </div>
            
            <div className="card-content">
              <h3>{servico.nome}</h3>
              <p>{servico.descricao}</p>
              <span className="preco-tag">{servico.preco}</span>
              <button 
              className="btn-acao"
              onClick={() =>
                navigate('/agendar')}>Agendar Sessão</button>
            </div>
          </div>
        ))}
      </div>

      <footer className="estetica-footer">
        <p>Todos os nossos procedimentos são realizados por profissionais certificados.</p>
      </footer>
    </div>
  );
}

export default Estetica;