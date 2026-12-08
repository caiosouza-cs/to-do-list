import React from 'react';
import '../css/home.css';
import { Link } from 'react-router-dom';
import { Button } from '@base-ui/react';

let usuarios = 5000;

const Home = () => {
  return (
    <>
      <main className="chamada animate-in fade-in slide-in-from-bottom-6 duration-700">
        <div className="container">
          <div className="chamada-banner">
            <div className="chamada-conteudo relative">
              <h1 className="chamada-titulo text-sm/15 mb-5 font-bold">
                Organize-se com Taskly!
              </h1>
              <p className="mt-10">
                Mais de {usuarios} usuários fazem parte da Taskly. Organize suas
                tarefas da universidade e do trabalho de forma simples
              </p>
              <Link
                to="register"
                id="register"
                className="absolute bottom-4 font-bold"
              >
                Cadastre-se
              </Link>
            </div>
            <div className="img">
              <img src={`${import.meta.env.BASE_URL}icons/image.png`} alt="" />
            </div>
          </div>
        </div>
      </main>
      <section className="planos ">
        <div className="container">
          <div className="planos-conteudo">
            <div>
              <img src={`${import.meta.env.BASE_URL}icons/image3.png`} alt="" />
            </div>
            <div>
              <h1 className="planos-titulo text-4xl font-bold">
                Taskly. Seu app de tarefas curtas
              </h1>
              <p className="text-[#BACBE2] font-bold mt-12">
                Desenvolvido por Caio Souza dos Anjos
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
