import React from 'react';
import '../css/home.css';
import { Link } from 'react-router-dom';

let usuarios = 5000;

const Home = () => {
  return (
    <>
      <main className="chamada animate-in fade-in slide-in-from-bottom-6 duration-700">
        <div className="container">
          <div className="chamada-banner">
            <div className="chamada-conteudo">
              <h1 className="chamada-titulo">Organize-se com Taskly!</h1>
              <p>
                Mais de {usuarios} usuários fazem parte da Taskly. Organize suas
                tarefas da universidade e do trabalho de forma simples
              </p>
              <Link to="register" id="register">
                Cadastre-se
              </Link>
            </div>
            <div className="img"></div>
          </div>
        </div>
      </main>
      <section className="planos ">
        <div className="container">
          <div className="planos-conteudo">
            <div className="img"></div>
            <div>
              <h1 className="planos-titulo">Veja alguns de nossos planos</h1>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
