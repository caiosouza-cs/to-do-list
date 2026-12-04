import TasklyLogo from '../../public/icons/tasklyLogo';
import React from 'react';
import '../css/header.css';
import { Link } from 'react-router-dom';
import { Button } from './ui/button';
const Header = () => {
  return (
    <header>
      <div className="container header">
        <TasklyLogo id="logo" iconSize={50} fontSize={35} />
        <nav>
          <ul className="menu">
            <li>
              <Link to="/" className="links">
                <span>Home</span>
              </Link>
            </li>
            <li>
              <Link to="login" className="links">
                <span>Login</span>
              </Link>
            </li>
            <li>
              <Button
                size="lg"
                className="py-2 px-6 ml-5"
                render={<a href="/register" />}
              >
                Cadastre-se
              </Button>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
