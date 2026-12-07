const API_URL = 'https://todo-api-0hhb.onrender.com';

export async function registerUser(data) {
  const response = await fetch(`${API_URL}/auth/register`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || 'Erro ao cadastrar usuário');
  }

  return result;
}
