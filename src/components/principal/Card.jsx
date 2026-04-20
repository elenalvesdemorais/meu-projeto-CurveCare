import './Card.css';

function Card (props) {
    return (
        <div className="card">
            <div className="card-img-container">
                <img src={props.imagem} alt={props.titulo} />
            </div>
            
            <div className="card-info">
                <span>{props.categoria}</span>
                <h3>{props.titulo}</h3>
                <p>{props.descricao}</p>
                <p className="price">R${props.preco}</p>
                <button className="btn-comprar" onClick={props.cliqueBotao}>Comprar</button>
            </div>
        </div>
    );
}
    
export default Card;