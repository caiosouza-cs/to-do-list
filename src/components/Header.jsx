import TasklyLogo from '../../public/icons/tasklyLogo';
import React from 'react';
import '../css/header.css';
import { Link } from 'react-router-dom';
const Header = () => {
  return (
    <header>
      <div className="container header">
        <TasklyLogo id="logo" iconSize={50} fontSize={35} />
        <nav>
          <ul className="menu">
            <li>
              <Link to="/">
                <span>Home</span>
              </Link>
            </li>
            <li>
              <Link to="login">
                <span>Login</span>
              </Link>
            </li>
            <li>
              <Link to="register" id="register">
                Cadastre-se
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
