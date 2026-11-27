/**
 * Capa de autenticación.
 *
 * ⚠️ Implementación SIMULADA: acepta cualquier usuario/contraseña no vacíos y
 * guarda la sesión en localStorage. Es el único punto que hay que reemplazar
 * por llamadas reales al backend (por ejemplo `POST ${API_URL}/auth/login`).
 */
export type User = {
  username: string;
  fullName?: string;
  email?: string;
};

export type RegisterData = {
  fullName: string;
  username: string;
  email: string;
  password: string;
};

const SESSION_KEY = 'petcare.session';
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export function getSession(): User | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? (JSON.parse(raw) as User) : null;
  } catch {
    return null;
  }
}

function saveSession(user: User): User {
  try {
    localStorage.setItem(SESSION_KEY, JSON.stringify(user));
  } catch {
    /* almacenamiento no disponible: la sesión vive solo en memoria */
  }
  return user;
}

export async function login(username: string, password: string): Promise<User> {
  await delay(350);
  if (!username.trim() || !password) {
    throw new Error('Usuario o contraseña incorrectos.');
  }
  return saveSession({ username: username.trim() });
}

export async function register(data: RegisterData): Promise<User> {
  await delay(450);
  return saveSession({
    username: data.username.trim(),
    fullName: data.fullName.trim(),
    email: data.email.trim(),
  });
}

export function logout(): void {
  try {
    localStorage.removeItem(SESSION_KEY);
  } catch {
    /* nada que limpiar */
  }
}
