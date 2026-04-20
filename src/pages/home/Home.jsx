import React from 'react';
import { useNavigate } from 'react-router-dom';
import Banner from '../../components/principal/Banner';
import './Home.css';

function Home() {
    const navigate = useNavigate();

    return (
        <div className="home-container">
            <Banner />

            <section className="section-features">
                <h2 className="section-title">✦ POR QUE ESCOLHER A CURVECARE? ✦</h2>
                <div className="features-grid">
                    <div className="feature-card-text">
                        <h3>Cintas, Meias e Talas</h3>
                        <p>Segurança e conforto para realçar suas curvas, e ideal para sua recuperação.</p>
                    </div>
                    <div className="feature-card-text">
                        <h3>Massagens e Drenagens</h3>
                        <p>Focado em estimular o sistema linfático para reduzir edemas(inchaço), eliminar toxinas e melhorar a circulação.</p>
                    </div>
                    <div className="feature-card-text">
                        <h3>Se interessou?</h3>
                        <p>Agende agora conosco.</p>
                    </div>
                </div>
            </section>

            <section className="section-experience">
                <div className="exp-text">
                    <h3>MAIS DO QUE PRODUTOS, UMA EXPERIÊNCIA COMPLETA</h3>
                    <div className="exp-items">
                        <div className="exp-item">
                            <span className="icon">💧</span>
                            <div>
                                <strong>Drenagem</strong>
                                <p>Pós-operatória</p>
                            </div>
                        </div>
                        <div className="exp-item">
                            <span className="icon">🖐️</span>
                            <div>
                                <strong>Massagem</strong>
                                <p>Modeladora</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="section-cta">
                <h2>Pronta para se sentir mais confiante?</h2>
            </section>
        </div>
    );
}

export default Home;