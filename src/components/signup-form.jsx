import { cn } from 'cn';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';

export function SignupForm({ className, ...props }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const { login } = useAuth();

  async function handleSubmit(event) {
    event.preventDefault();

    if (password !== confirmPassword) {
      alert('As senhas não coincidem!');
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        'https://todo-api-0hhb.onrender.com/api/register/',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            username: name,
            email,
            password,
          }),
        },
      );

      const json = await response.json();

      if (!response.ok) {
        const mensagemErro =
          json.detail ||
          json.message ||
          json.username?.[0] ||
          json.email?.[0] ||
          json.password?.[0] ||
          'Erro ao cadastrar usuário';

        throw new Error(mensagemErro);
      }

      const tokenRecebido = json.token || json.access;

      if (tokenRecebido) {
        login({
          token: tokenRecebido,
          user: json.user || { username: name, email },
        });
        navigate('/dashboard', { replace: true });
      } else {
        alert('Cadastro realizado com sucesso! Faça login para continuar.');
        navigate('/login', { replace: true });
      }
    } catch (error) {
      console.error('Erro no cadastro:', error);
      alert(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className={cn('flex flex-col gap-6 shadow-lg', className)} {...props}>
      <Card className="p-10">
        <CardHeader className="text-center">
          <CardTitle className="text-xl">Crie sua conta</CardTitle>
          <CardDescription>
            Entre com seu e-mail para criar sua conta
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit}>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="name">Username</FieldLabel>
                <Input
                  id="name"
                  type="text"
                  placeholder="fulano_de_tal"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </Field>

              <Field>
                <FieldLabel htmlFor="email">Email</FieldLabel>
                <Input
                  id="email"
                  type="email"
                  placeholder="m@example.com"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </Field>

              <Field className="grid grid-cols-2 gap-4">
                <Field>
                  <FieldLabel htmlFor="password">Senha</FieldLabel>
                  <Input
                    id="password"
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </Field>

                <Field>
                  <FieldLabel htmlFor="confirm-password">
                    Confirme a senha
                  </FieldLabel>
                  <Input
                    id="confirm-password"
                    type="password"
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                  />
                </Field>
              </Field>

              <Field>
                <Button
                  type="submit"
                  className="font-bold py-5"
                  disabled={loading}
                >
                  {loading ? 'Criando conta...' : 'Criar Conta'}
                </Button>

                <FieldDescription className="text-center">
                  Já tem uma conta? <Link to="/login">Login</Link>
                </FieldDescription>
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
