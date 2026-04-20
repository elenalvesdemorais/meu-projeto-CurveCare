import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/home/Home'
import Produtos from './pages/produtos/Produtos'
import Estetica from './pages/estetica/Estetica'
import Contato from './pages/contato/Contato'
import Agendar from './pages/agendar/Agendar'
import Banner from './components/principal/Banner'

import Header from './components/Header';
import Footer from './components/Footer';

function App() {
  return (
    <Router>

      <Header />

      <main style={{minHeight: '80hv'}} >
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/produtos" element={<Produtos />} />
          <Route path="/estetica" element={<Estetica />} />
          <Route path="/contato" element={<Contato />} />
          <Route path="/agendar" element={<Agendar />} />
        </Routes>
      </main>

      <Footer />
    </Router>
  );
}

export default App
