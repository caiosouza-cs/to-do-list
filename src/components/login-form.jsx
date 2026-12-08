'use client';

import { cn } from 'cn';
import { Button } from '@/components/ui/button';
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { GalleryVerticalEndIcon } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';

export function LoginForm({ className, ...props }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);

    try {
      const response = await fetch(
        'https://todo-api-0hhb.onrender.com/api/login/',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            username,
            password,
          }),
        },
      );

      const json = await response.json();

      console.log('Status:', response.status);
      console.log('Resposta:', json);

      if (!response.ok) {
        console.log('Detalhes do erro:', JSON.stringify(json, null, 2));

        throw new Error(
          json.detail || json.message || 'Usuário ou senha inválidos',
        );
      }

      // console.log('Login realizado:', json);
      const tokenRecebido = json.token || json.access;
      if (!tokenRecebido) {
        throw new Error('Token não encontrado na resposta do servidor');
      }
      login({
        token: tokenRecebido,
        user: json.user || { username },
      });
      navigate('/dashboard', { replace: true });

      localStorage.setItem('token', json.token);
      localStorage.setItem('user', JSON.stringify(json.user));
    } catch (error) {
      console.error('Erro no login:', error);
      alert(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className={cn('flex flex-col gap-6', className)} {...props}>
      <form onSubmit={handleSubmit}>
        <FieldGroup>
          <div className="flex flex-col items-center gap-2 text-center">
            <a
              href="#"
              className="flex flex-col items-center gap-2 font-medium"
            >
              <div className="flex size-8 items-center justify-center rounded-md">
                <GalleryVerticalEndIcon className="size-6" />
              </div>
              <span className="sr-only">Taskly</span>
            </a>

            <h1 className="text-xl font-bold">Bem vindo a Taskly!</h1>

            <FieldDescription>
              Não tem uma conta?
              <a href="/register"> Cadastre-se</a>
            </FieldDescription>
          </div>

          <Field>
            <FieldLabel htmlFor="username">Username</FieldLabel>
            <Input
              id="username"
              type="text"
              placeholder="caio_cs"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />

            <FieldLabel htmlFor="senha">Senha</FieldLabel>
            <Input
              id="senha"
              type="password"
              placeholder="******"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </Field>

          <Field>
            <Button type="submit" className="h-10" disabled={loading}>
              {loading ? 'Entrando...' : 'Login'}
            </Button>
          </Field>
        </FieldGroup>
      </form>
    </div>
  );
}
