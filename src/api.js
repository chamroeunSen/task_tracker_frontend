const API_URL = import.meta.env.VITE_API_URL;

export async function getTasks() {
  const response = await fetch(`${API_URL}/tasks`);
  console.log("res", response)
  return response.json();
}

export async function createTask(title) {
  const response = await fetch(`${API_URL}/tasks`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ title })
  });

  return response.json();
}

export async function toggleTask(id, completed) {
  await fetch(`${API_URL}/tasks/${id}/toggle`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ completed })
  });
}

export async function deleteTask(id) {
  await fetch(`${API_URL}/tasks/${id}`, {
    method: 'DELETE'
  });
}


// Project
export async function getProjects() {
  const response = await fetch(`${API_URL}/projects`);
  console.log("res", response)
  return response.json();
}

export async function createProject(title) {
  const response = await fetch(`${API_URL}/projects`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ title })
  });

  return response.json();
}

export async function toggleProject(id, completed) {
  await fetch(`${API_URL}/projects/${id}/toggle`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ completed })
  });
}

export async function deleteProject(id) {
  await fetch(`${API_URL}/projects/${id}`, {
    method: 'DELETE'
  });
}