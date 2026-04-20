import React, { useState } from 'react';
import './Contato.css';

function Contato() {
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    cpf: '',
    assunto: '',
    mensagem: ''
  });

  const validarCPFCompleto = (cpf) => {
  cpf = cpf.replace(/[^\d]+/g, ''); /* remove os caracteres especiais para garantir que só há números */
  if (cpf.length !== 11 || !!cpf.match(/(\d)\1{10}/)) return false; /* Verifica tamanho e números repetidos */
  
  let soma = 0;
  let resto;
  
  /* valida o 1º dígito */
  for (let i = 1; i <= 9; i++) soma = soma + parseInt(cpf.substring(i-1, i)) * (11 - i);
  resto = (soma * 10) % 11;
  if ((resto === 10) || (resto === 11)) resto = 0;
  if (resto !== parseInt(cpf.substring(9, 10))) return false;
  
  soma = 0;
  /* valida o 2º dígito */
  for (let i = 1; i <= 10; i++) soma = soma + parseInt(cpf.substring(i-1, i)) * (12 - i);
  resto = (soma * 10) % 11
  if ((resto === 10) || (resto === 11)) resto = 0;
  if (resto !== parseInt(cpf.substring(10, 11))) return false;
  
  return true;
};

  const validarFormulario = () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (!validarCPFCompleto(formData.cpf)) {
      alert("Por favor, insira um CPF válido.");
      return false;
    }

    if (!emailRegex.test(formData.email)) {
      alert("Por favor, insira um e-mail válido.");
      return false;
    }

    return true;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === 'cpf') {
      /*remove o que não é número */
      let v = value.replace(/\D/g, '');
      
      /* Aplica o 000.000.000-00 */
      v = v.replace(/(\d{3})(\d)/, '$1.$2'); /*adiciona o primeiro ponto após 3 digitos*/
      v = v.replace(/(\d{3})(\d)/, '$1.$2');/*adiciona o segundo ponto após mais 3 digitos*/
      v = v.replace(/(\d{3})(\d{1,2})$/, '$1-$2');/*adiciona o traço antes dos ultimos 2 digitos*/
      
      setFormData({ ...formData, [name]: v });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validarFormulario()) {
      console.log("Contato enviado:", formData);
      alert("Mensagem enviada com sucesso! Entraremos em contato via e-mail.");
      /*Limpa o formulário após o envio*/
        setFormData({ nome: '', email: '', cpf: '', assunto:'', mensagem: ''});
    };
  }

  return (
    <div className="contato-page">
      <div className="contato-header">
        <h1>Central de Atendimento</h1>
        <p>Estamos aqui para tirar suas dúvidas e ouvir suas sugestões.</p>
      </div>

      <div className="contato-container">
       
        <div className="contato-sidebar">
          <div className="info-card">
            <h3>Nosso Endereço</h3>
            <p>Centro - Rio de Janeiro, RJ</p>
          </div>
          <div className="info-card">
            <h3>E-mail Direto</h3>
            <p>contato@curvecare.com.br</p>
          </div>
          <div className="info-card">
            <h3>WhatsApp</h3>
            <p>(21) 99999-9999</p>
          </div>
        </div>

        <div className="contato-form-area">
          <form onSubmit={handleSubmit}>
            <div className="input-row">
              <div className="field">
                <label>Nome Completo</label>
                <input 
                type="text" 
                name="nome" 
                value={formData.nome} 
                onChange={handleChange} 
                required 
                />
              </div>
              <div className="field">
                <label>CPF (Apenas números)</label>
                <input 
                  type="text" 
                  name="cpf" 
                  value={formData.cpf} 
                  onChange={handleChange} 
                  maxLength="14" 
                  placeholder="000.000.000-00"
                  required 
                />
              </div>
            </div>

            <div className="field">
              <label>E-mail Acadêmico ou Pessoal</label>
              <input 
              type="email" 
              name="email" 
              value={formData.email}
              onChange={handleChange} 
              required />
            </div>

            <div className="field">
              <label>Assunto</label>
              <select name="assunto" value={formData.assunto} onChange={handleChange} required>
                {/*opção padrão vazia para forçar o usuário a escolher uma válida*/}
                <option value="">Selecione um motivo...</option>
                <option value="duvida">Dúvida sobre Produtos</option>
                <option value="parceria">Parcerias</option>
                <option value="reclamacao">Sugestões ou Reclamações</option>
              </select>
            </div>

            <div className="field">
              <label>Sua Mensagem</label>
              <textarea name="mensagem" rows="5" value={formData.mensagem} onChange={handleChange} required></textarea>
            </div>

            <button type="submit" className="btn-enviar-contato">Enviar Mensagem</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Contato;