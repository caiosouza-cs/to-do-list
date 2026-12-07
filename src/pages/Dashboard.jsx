import React, { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Field, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { useAuth } from '@/contexts/AuthContext';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';

const BASE_URL = 'https://todo-api-0hhb.onrender.com';
const TASKS_URL = `${BASE_URL}/api/tasks/`;

const Dashboard = () => {
  const [titulo, setTitulo] = useState('');
  const [descricao, setDescricao] = useState('');
  const [tarefas, setTarefas] = useState([]);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);

  const { token } = useAuth();

  useEffect(() => {
    async function carregarTarefas() {
      try {
        const response = await fetch(TASKS_URL, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const json = await response.json();

        if (!response.ok) {
          throw new Error(json.detail || 'Erro ao carregar tarefas');
        }

        setTarefas(Array.isArray(json) ? json : json.results || []);
      } catch (error) {
        console.error('Erro ao buscar tarefas:', error);
      }
    }

    if (token) {
      carregarTarefas();
    }
  }, [token]);

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);

    try {
      const response = await fetch(TASKS_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title: titulo,
          description: descricao,
          done: false,
        }),
      });

      const json = await response.json();

      if (!response.ok) {
        throw new Error(json.detail || 'Erro ao criar tarefa');
      }

      setTarefas((prev) => [json, ...prev]);
      setTitulo('');
      setDescricao('');
      setOpen(false);
    } catch (error) {
      console.error('Erro ao criar tarefa:', error);
      alert(error.message);
    } finally {
      setLoading(false);
    }
  }

  async function toggleDone(tarefa) {
    try {
      const response = await fetch(`${TASKS_URL}${tarefa.id}/`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          done: !tarefa.done,
        }),
      });

      const json = await response.json();

      if (!response.ok) {
        throw new Error(json.detail || 'Erro ao atualizar tarefa');
      }

      setTarefas((prev) =>
        prev.map((item) => (item.id === tarefa.id ? json : item)),
      );
    } catch (error) {
      console.error('Erro ao atualizar tarefa:', error);
      alert(error.message);
    }
  }

  async function deletarTarefa(id) {
    try {
      const response = await fetch(`${TASKS_URL}${id}/`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error('Erro ao excluir tarefa');
      }

      setTarefas((prev) => prev.filter((item) => item.id !== id));
    } catch (error) {
      console.error('Erro ao excluir tarefa:', error);
      alert(error.message);
    }
  }

  return (
    <div className="mx-auto flex flex-col gap-6 p-4 container">
      <div className="flex flex-col gap-3 mt-16">
        {tarefas.length === 0 ? (
          <p className="text-center text-sm text-muted-foreground">
            Nenhuma tarefa cadastrada ainda.
          </p>
        ) : (
          tarefas.map((tarefa) => (
            <div
              key={tarefa.id}
              className="flex items-start justify-between gap-3 rounded-md border p-3 shadow-xs"
            >
              <div className="flex items-start gap-2.5">
                <input
                  type="checkbox"
                  checked={Boolean(tarefa.done)}
                  onChange={() => toggleDone(tarefa)}
                  className="mt-1 size-4 cursor-pointer"
                />
                <div>
                  <h2
                    className={`font-semibold ${
                      tarefa.done ? 'line-through opacity-60' : ''
                    }`}
                  >
                    {tarefa.title}
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    {tarefa.description}
                  </p>
                </div>
              </div>

              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => deletarTarefa(tarefa.id)}
              >
                Excluir
              </Button>
            </div>
          ))
        )}
      </div>

      <Dialog open={open} onOpenChange={setOpen} className="p-10">
        <DialogTrigger
          render={<Button variant="outline">Nova Tarefa</Button>}
        />
        <DialogContent className="p-10">
          <form onSubmit={handleSubmit} className="flex flex-col gap-10">
            <DialogHeader>
              <DialogTitle>Nova Tarefa</DialogTitle>
              <DialogDescription>
                Preencha os dados para criar uma nova tarefa.
              </DialogDescription>
            </DialogHeader>

            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="titulo">Tarefa</FieldLabel>
                <Input
                  id="titulo"
                  type="text"
                  placeholder="Ex: Estudar React"
                  required
                  value={titulo}
                  onChange={(e) => setTitulo(e.target.value)}
                />

                <FieldLabel htmlFor="descricao">Descrição</FieldLabel>
                <Input
                  id="descricao"
                  type="text"
                  placeholder="Detalhes da tarefa"
                  required
                  value={descricao}
                  onChange={(e) => setDescricao(e.target.value)}
                />
              </Field>
            </FieldGroup>

            <DialogFooter>
              <DialogClose
                render={<Button variant="outline">Cancelar</Button>}
              />
              <Button type="submit" disabled={loading}>
                {loading ? 'Salvando...' : 'Adicionar tarefa'}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Dashboard;
