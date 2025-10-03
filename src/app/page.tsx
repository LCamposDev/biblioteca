import React from 'react';


export default function HomePage() {
  return (
    <section className="home-section">
      <div className="home-grid">
        <div>
          <div className="hero-card">
            <div className="hero-bg" />
            <h1>Bem-vindo</h1>
            <h3>Sistema de Biblioteca WEB 3</h3>
            <p>Gerencie livros, autores, usuários e empréstimos com uma interface rápida e prática — tudo pensado para facilitar o seu fluxo de trabalho.</p>


            <div className="hero-buttons">
              <a href="#" className="btn-primary">Começar</a>
              <a href="/autores" className="btn-secondary">Ver Autores</a>
            </div>
          </div>


          <div className="features-row">
            <div className="card">
              <strong>Cadastro rápido</strong>
              <div>Adicione autores e livros em segundos.</div>
            </div>
            <div className="card">
              <strong>Busca</strong>
              <div>Filtre por nome, título ou ISBN.</div>
            </div>
          </div>
        </div>
        <aside>
          <div className="side-card">
            <h4>Painel Rápido</h4>
            <div className="side-sub">Resumo</div>


            <div className="stats-grid">
              <div className="stat-box">
                <div className="stat-number">0</div>
                <div className="stat-label">Autores</div>
              </div>
              <div className="stat-box">
                <div className="stat-number">0</div>
                <div className="stat-label">Livros</div>
              </div>
            </div>


            <div className="side-button">
              <a href="/autores" className="btn-primary">Gerenciar Autores</a>
            </div>
          </div>
        </aside>


      </div>
    </section>
  );
}