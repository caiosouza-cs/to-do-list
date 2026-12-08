import TasklyLogo from '../../public/icons/tasklyLogo';
import React from 'react';
import '../css/header.css';
import { Link } from 'react-router-dom';
import { Button } from './ui/button';
import { useAuth } from '@/contexts/AuthContext';
import {
  House,
  ListTodo,
  LogIn,
  LogOut,
  UserRound,
  UserRoundPlus,
} from 'lucide-react';
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Separator } from '@/components/ui/separator';

const Header = () => {
  const { user, logout } = useAuth();
  return (
    <header>
      <div className="container header">
        <TasklyLogo id="logo" />
        <nav>
          <ul className="menu">
            <li>
              <Link to="/" className="links">
                <span className="flex items-center gap-1">
                  <House size="20" />
                  Home
                </span>
              </Link>
            </li>

            {!user ? (
              <>
                <li>
                  <Link to="login" className="links">
                    <span className="flex items-center gap-1">
                      <LogIn size="20" />
                      Login
                    </span>
                  </Link>
                </li>
                <li>
                  <Button
                    size="lg"
                    className="py-2 px-6 ml-5"
                    render={<Link to="/register" />}
                  >
                    <UserRoundPlus />
                    Cadastre-se
                  </Button>
                </li>
              </>
            ) : (
              <>
                {' '}
                <li>
                  <Link to="dashboard" className="links">
                    <span className="flex items-center gap-1">
                      <ListTodo />
                      Suas tarefas
                    </span>
                  </Link>
                </li>
                <li>
                  <Popover>
                    <PopoverTrigger
                      render={
                        <Button variant="outline" className="bg-green-100">
                          <UserRound />
                          {user.username}
                        </Button>
                      }
                    ></PopoverTrigger>
                    <PopoverContent>
                      <PopoverHeader>
                        <PopoverTitle className="flex items-center gap-2">
                          <span className="text-lg text-gray-800">
                            {user.username}
                          </span>
                          <Separator orientation="vertical" />
                          <span className="text-sm text-gray-400">
                            {user.email}
                          </span>
                        </PopoverTitle>
                        <PopoverDescription>
                          <Button
                            variant="destructive"
                            onClick={logout}
                            className="w-full mt-5"
                          >
                            <LogOut />
                            Sair
                          </Button>
                        </PopoverDescription>
                      </PopoverHeader>
                    </PopoverContent>
                  </Popover>
                </li>
                {/* <li>
           
                </li> */}
              </>
            )}
          </ul>
        </nav>
      </div>
      <Separator />
    </header>
  );
};

export default Header;
