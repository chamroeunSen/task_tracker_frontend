const API_URL = import.meta.env.VITE_API_URL;

export async function login(email, password) {
  const res = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password })
  });
  if (!res.ok) throw new Error("Invalid username/password combination");
  return res.json(); // Returns { token, email }
}

export async function register(email, password) {
  const res = await fetch(`${API_URL}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password })
  });
  if (!res.ok) throw new Error("Registration failed or user already exists");
  return res.json();
}

const getAuthHeaders = () => {
  const token = localStorage.getItem('orbit_token');
  return {
    "Content-Type": "application/json",
    ...(token ? { "Authorization": `Bearer ${token}` } : {})
  };
};


export async function getTasks() {
  const response = await fetch(`${API_URL}/tasks`, {
     headers: getAuthHeaders()
  });
  return response.json();
}

export async function createTask(content) {
  const response = await fetch(`${API_URL}/tasks`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(content)
  });

  return response;
}

export async function updateTask(id, content) {
  await fetch(`${API_URL}/tasks/${id}`, {
    method: 'PUT',
    headers: getAuthHeaders(),
    body: JSON.stringify(content)
  });
}

export async function deleteTask(id) {
  await fetch(`${API_URL}/tasks/${id}`, {
    headers: getAuthHeaders(),
    method: 'DELETE'
  });
}


// Project
export async function getProjects() {
  const response = await fetch(`${API_URL}/projects`, {
    headers: getAuthHeaders()
  });
  return response.json();
}

export async function createProject(content) {
  const response = await fetch(`${API_URL}/projects`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(content)
  });

  return response;
}

export async function updateProject(id, content) {
  await fetch(`${API_URL}/projects/${id}`, {
    method: 'PUT',
    headers: getAuthHeaders(),
    body: JSON.stringify( content )
  });
}

export async function deleteProject(id) {
  await fetch(`${API_URL}/projects/${id}`, {
    headers: getAuthHeaders(),
    method: 'DELETE'
  });
}