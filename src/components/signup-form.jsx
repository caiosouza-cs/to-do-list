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

export function SignupForm({ className, ...props }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();

    if (password !== confirmPassword) {
      alert('As senhas não coincidem!');
      return;
    }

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

      console.log('Status:', response.status);
      console.log('Resposta:', json);
      console.log('URL final:', response.url);
      console.log('Redirecionado:', response.redirected);

      if (!response.ok) {
        throw new Error(
          json.detail || json.message || 'Erro ao cadastrar usuário',
        );
      }
      if (!response.ok) {
        console.log('Detalhes da validação:', JSON.stringify(json, null, 2));

        throw new Error(JSON.stringify(json));
      }

      alert('Cadastro realizado com sucesso!');

      localStorage.setItem('token', json.token);
      localStorage.setItem('user', JSON.stringify(json.user));
    } catch (error) {
      console.error('Erro no cadastro:', error);
      alert(error.message);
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
                <Button type="submit" className="font-bold py-5">
                  Criar Conta
                </Button>

                <FieldDescription className="text-center">
                  Já tem uma conta? <a href="/login">Login</a>
                </FieldDescription>
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
