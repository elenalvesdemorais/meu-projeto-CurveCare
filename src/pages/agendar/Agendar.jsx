import React, { useState } from 'react';
import './Agendar.css';

function Agendar() {
  const [formData, setFormData] = useState({
    nome: '',
    servico: '',
    data: '',
    horario: '',
    numero: '',
    mensagem: ''
  });

  const handleChange = (e) => {
  const { name, value } = e.target;

  if (name === 'cpf') {
    let v = value.replace(/\D/g, ''); /*limpa os caracteres nao numericos*/
    v = v.replace(/(\d{3})(\d)/, '$1.$2');
    v = v.replace(/(\d{3})(\d)/, '$1.$2');
    v = v.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
    setFormData({ ...formData, [name]: v });

  } else if (name === 'numero') { 
    let v = value.replace(/\D/g, '');
    
    /* Formato: (00) 00000-0000*/
    v = v.replace(/^(\d{2})(\d)/g, '($1) $2'); /* aqui coloca parênteses no DDD */
    v = v.replace(/(\d{5})(\d)/, '$1-$2');    /* aqi coloca o traço após o 5º dígito no padrão de 9 digitos*/
    
    setFormData({ ...formData, [name]: v });

  } else {
    setFormData({ ...formData, [name]: value });
  }
};

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Agendamento:", formData);
    alert(`Obrigado, ${formData.nome}! Seu agendamento foi solicitado.`);
    /*limpar o campo*/
    setFormData({ nome: '', servico: '', data: '', horario:'', numero:'', mensagem: ''});
  };

  return (
    <section className="agendar-section">
      <div className="agendar-container">
        
        <div className="agendar-texto">
          <h1>Se interessou por algo?</h1>
          <p>Agende agora sua avaliação e comece sua transformação com a CurveCare. Nossa equipe está pronta para te atender!</p>
        </div>

        <div className="agendar-card">
          <form onSubmit={handleSubmit} className="form-clean">
            <input 
              type="text" name="nome" placeholder="Seu Nome" 
              value={formData.nome} onChange={handleChange} required 
            />
            
            <select name="servico" value={formData.servico} onChange={handleChange} required>
              <option value="">Qual serviço deseja?</option>
              <option value="drenagem">Drenagem Linfática</option>
              <option value="massagem">Massagem Modeladora</option>
              <option value="modeladora">Cinta Modeladora diária</option>
              <option value="pos-cirurgico">Cinta Pós-Cirúrgica</option>
              <option value="Meia Antitrombo Pré e Pós-Cirúgico">Meia Antitrombo Pré e Pós-Cirúgico</option>
              <option value="Placa Tala Pós-Cirúrgica Flexível">Placa Tala Pós-Cirúrgica Flexível</option>
            </select>

            <div className="input-group">
              <input type="date" name="data" value={formData.data} onChange={handleChange} required />
              <input type="time" name="horario" value={formData.horario} onChange={handleChange} required />
            </div>

            <input 
              type="text" name="numero" placeholder="WhatsApp (DDD + Número)" 
              value={formData.numero} onChange={handleChange} maxLength="15" required 
            />

            <textarea 
              name="mensagem" placeholder="Alguma dúvida ou observação especial?" 
              value={formData.mensagem} onChange={handleChange} rows="3"
            ></textarea>

            <button type="submit" className="btn-agendar">Agendar Agora</button>
          </form>
        </div>

      </div>
    </section>
  );
}

export default Agendar;