import TasklyLogo from '../../public/icons/tasklyLogo';
import React from 'react';
import '../css/header.css';
import { Link } from 'react-router-dom';
import { Button } from './ui/button';
import { useAuth } from '@/contexts/AuthContext';

const Header = () => {
  const { user, logout } = useAuth();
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

            {!user ? (
              <>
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
              </>
            ) : (
              <>
                <li>
                  <Link to="dashboard" className="links">
                    Dashboard
                  </Link>
                </li>
                <li>
                  <h1 className="links">Olá, {user.username}!</h1>
                </li>
                <li>
                  <Button
                    variant="destructive"
                    onClick={logout}
                    className="ml-4"
                  >
                    Sair
                  </Button>
                </li>
              </>
            )}
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
