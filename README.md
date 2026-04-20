# 🌿 CurveCare - Clínica de Estética

Este projeto é uma aplicação web moderna desenvolvida para a *CurveCare, uma clínica de estética fictícia que simula uma e=commerce focada em serviços pós-operatórios e bem-estar de luxo. A aplicação foi migrada de um modelo estático para uma arquitetura robusta em **React.js*.

---

## 🛠️ Tecnologias e Escolhas Técnicas

O projeto foi construído focando em performance e manutenibilidade:

* *React.js + Vite*: Utilizados para criar uma interface rápida com atualização em tempo real (HMR).
* *CSS3 (Flexbox & Grid)*: Toda a estilização foi feita de forma personalizada, utilizando uma paleta de cores Roxas e Dark para transmitir sofisticação.
* *Design Minimalista*: Optei por uma interface limpa, priorizando a tipografia e a usabilidade em dispositivos móveis (Mobile First).
* *Docker*: O projeto está totalmente conteinerizado, garantindo que o ambiente de desenvolvimento seja idêntico em qualquer máquina.

---

## 🐳 Como Executar o Projeto (Docker)

Para rodar a aplicação sem precisar instalar dependências localmente, utilize o Docker Compose:

Pré-requisitos:
.Docker Instalado.

1.  No terminal, navegue até a raiz do projeto, execute:
    bash
    docker-compose up --build
    
2.  Após o processo terminar, o site estará disponível no seu navegador em: *http://localhost:5173*

---

## 📂 Metodologia de Desenvolvimento (Git Flow)

Para atender aos requisitos de boas práticas profissionais, o projeto seguiu rigorosamente o fluxo de branches:

* *Branch main*: Contém apenas o código estável e revisado.
* *Feature Branches*: Cada funcionalidade (como a configuração do Docker ou o formulário de agendamento) foi desenvolvida em branches separadas (ex: feature/docker-setup).
* *Pull Requests*: As integrações foram feitas via PRs, permitindo a revisão do código antes do merge final.

---

## ✒️ Desenvolvedor

* *Elen Alves de Morais*