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
import { SquarePen, Trash } from 'lucide-react';
import { Spinner } from '@/components/ui/spinner';

const BASE_URL = 'https://todo-api-0hhb.onrender.com';
const TASKS_URL = `${BASE_URL}/api/tasks/`;

const Dashboard = () => {
  const [titulo, setTitulo] = useState('');
  const [descricao, setDescricao] = useState('');
  const [createOpen, setCreateOpen] = useState(false);

  const [tarefaEditando, setTarefaEditando] = useState(null);
  const [editTitulo, setEditTitulo] = useState('');
  const [editDescricao, setEditDescricao] = useState('');
  const [editOpen, setEditOpen] = useState(false);

  const [todasTarefas, setTodasTarefas] = useState([]);
  const [loadingInicial, setLoadingInicial] = useState(true);
  const [salvando, setSalvando] = useState(false);

  const { token } = useAuth();

  const tarefas = todasTarefas.filter((item) => !item.done);
  const tarefasConcluidas = todasTarefas.filter((item) => Boolean(item.done));

  useEffect(() => {
    async function carregarTarefas() {
      setLoadingInicial(true);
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

        const lista = Array.isArray(json) ? json : json.results || [];
        const unicas = Array.from(
          new Map(lista.map((item) => [item.id, item])).values(),
        );
        setTodasTarefas(unicas);
      } catch (error) {
        console.error('Erro ao buscar tarefas:', error);
      } finally {
        setLoadingInicial(false);
      }
    }

    if (token) {
      carregarTarefas();
    } else {
      setLoadingInicial(false);
    }
  }, [token]);

  async function handleSubmit(event) {
    event.preventDefault();
    setSalvando(true);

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

      setTodasTarefas((prev) => [
        json,
        ...prev.filter((item) => item.id !== json.id),
      ]);

      setTitulo('');
      setDescricao('');
      setCreateOpen(false);
    } catch (error) {
      console.error('Erro ao criar tarefa:', error);
      alert(error.message);
    } finally {
      setSalvando(false);
    }
  }

  function abrirEdicao(tarefa) {
    setTarefaEditando(tarefa);
    setEditTitulo(tarefa.title);
    setEditDescricao(tarefa.description);
    setEditOpen(true);
  }

  async function atualizarTarefa(event) {
    event.preventDefault();
    if (!tarefaEditando) return;

    setSalvando(true);

    try {
      const response = await fetch(`${TASKS_URL}${tarefaEditando.id}/`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title: editTitulo,
          description: editDescricao,
        }),
      });

      const json = await response.json();

      if (!response.ok) {
        throw new Error(json.detail || 'Erro ao atualizar tarefa');
      }

      setTodasTarefas((prev) =>
        prev.map((item) => (item.id === tarefaEditando.id ? json : item)),
      );

      setEditOpen(false);
      setTarefaEditando(null);
    } catch (error) {
      console.error('Erro ao atualizar tarefa:', error);
      alert(error.message);
    } finally {
      setSalvando(false);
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

      setTodasTarefas((prev) =>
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

      setTodasTarefas((prev) => prev.filter((item) => item.id !== id));
    } catch (error) {
      console.error('Erro ao excluir tarefa:', error);
      alert(error.message);
    }
  }

  function renderCard(tarefa) {
    return (
      <div
        key={tarefa.id}
        className="only:col-span-full flex items-start justify-between gap-3 rounded-md border p-3 shadow-xs"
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

        <div className="flex gap-1.5">
          <Button
            type="button"
            variant="destructive"
            size="icon"
            onClick={() => deletarTarefa(tarefa.id)}
          >
            <Trash />
          </Button>

          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={() => abrirEdicao(tarefa)}
          >
            <SquarePen />
          </Button>
        </div>
      </div>
    );
  }

  if (loadingInicial) {
    return (
      <div className="flex min-h-[50vh] w-full flex-col items-center justify-center gap-3">
        <Spinner />
        <p className="text-sm text-muted-foreground">
          Carregando tarefas... A API pode levar alguns segundos para iniciar.
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto flex flex-col gap-8 p-4 container">
      <div className="flex justify-between mt-20">
        <Dialog open={createOpen} onOpenChange={setCreateOpen}>
          <DialogTrigger
            render={
              <Button className="rounded-full h-9 w-fit ">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-plus"
                >
                  <path d="M5 12h14" />
                  <path d="M12 5v14" />
                </svg>
              </Button>
            }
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
                <Button type="submit" disabled={salvando}>
                  {salvando ? 'Salvando...' : 'Adicionar tarefa'}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
        <div className="flex gap-4 text-sm text-muted-foreground">
          <div className="border px-4 py-2 rounded">
            {tarefas.length} tarefas por fazer
          </div>
          <div className="border px-4 py-2 rounded">
            {tarefasConcluidas.length} tarefas concluídas
          </div>
        </div>
      </div>

      <section className="flex flex-col gap-3 my-5 bg-gray-50 p-10 border rounded-xl">
        <h2 className="text-lg font-semibold text-gray-700">
          Tarefas por fazer
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {tarefas.length === 0 ? (
            <p className="text-center text-sm text-muted-foreground only:col-span-full">
              Nenhuma tarefa por fazer no momento.
            </p>
          ) : (
            tarefas.map((tarefa) => renderCard(tarefa))
          )}
        </div>
      </section>

      <section className="flex flex-col gap-3 my-5 bg-gray-50 p-10 border rounded-xl mb-20">
        <h2 className="text-lg font-semibold text-gray-700">
          Tarefas concluídas
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {tarefasConcluidas.length === 0 ? (
            <p className="text-center text-sm text-muted-foreground only:col-span-full">
              Nenhuma tarefa concluída ainda.
            </p>
          ) : (
            tarefasConcluidas.map((tarefa) => renderCard(tarefa))
          )}
        </div>
      </section>

      <Dialog open={editOpen} onOpenChange={setEditOpen}>
        <DialogContent className="p-10">
          <form onSubmit={atualizarTarefa} className="flex flex-col gap-10">
            <DialogHeader>
              <DialogTitle>Atualizar tarefa</DialogTitle>
              <DialogDescription>
                Altere os dados da tarefa selecionada.
              </DialogDescription>
            </DialogHeader>

            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="edit-titulo">Tarefa</FieldLabel>
                <Input
                  id="edit-titulo"
                  type="text"
                  placeholder="Ex: Estudar React"
                  required
                  value={editTitulo}
                  onChange={(e) => setEditTitulo(e.target.value)}
                />

                <FieldLabel htmlFor="edit-descricao">Descrição</FieldLabel>
                <Input
                  id="edit-descricao"
                  type="text"
                  placeholder="Detalhes da tarefa"
                  required
                  value={editDescricao}
                  onChange={(e) => setEditDescricao(e.target.value)}
                />
              </Field>
            </FieldGroup>

            <DialogFooter>
              <DialogClose
                render={<Button variant="outline">Cancelar</Button>}
              />
              <Button type="submit" disabled={salvando}>
                {salvando ? 'Atualizando...' : 'Salvar alterações'}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Dashboard;
