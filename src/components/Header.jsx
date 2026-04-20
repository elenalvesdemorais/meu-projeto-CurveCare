import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css';

export default function Header() {
  return (
    <header className="navbar">
      <div className="navbar-container">
        <div className="navbar-logo">
          <Link to="/" className="logo-text">CurveCare</Link>
        </div>
        <nav className="navbar-menu">
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/produtos">Produtos</Link></li>
            <li><Link to="/estetica">Estéticas</Link></li>
            <li><Link to="/contato">Contato</Link></li>
            <li>
              <Link to="/agendar" className="btn-agendar">
                Agendar Agora
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}