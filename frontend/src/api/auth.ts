import type { AuthResult, User } from '../types';

/**
 * Warstwa API logowania.
 *
 * - Domyślnie działa na KONTACH TESTOWYCH (bez backendu).
 * - Po podłączeniu backendu ustaw w frontend/.env: VITE_USE_MOCK_API=false
 *   i VITE_API_URL=http://localhost:8000
 *
 * Kontrakt z backendem (FastAPI):
 *   POST /auth/login  (form: username=<e-mail>, password)  -> { access_token, token_type }
 *   GET  /auth/me     (nagłówek Authorization: Bearer <token>) -> { id, email, name, role }
 */

export const USE_MOCK = import.meta.env.VITE_USE_MOCK_API !== 'false';
const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:8000';

export const DEMO_ACCOUNT = { email: 'anna@deskly.pl', password: 'haslo123' };

const MSG_INVALID = 'Nieprawidłowy e-mail lub hasło.';
const MSG_NETWORK = 'Brak połączenia z serwerem. Spróbuj ponownie za chwilę.';
const MSG_GENERIC = 'Nie udało się zalogować. Spróbuj ponownie.';

// ---------------------------------------------------------------------------
// MOCK – tylko do developmentu. Usunąć po podłączeniu backendu
// (hasła nigdy nie powinny być przechowywane we froncie).
// ---------------------------------------------------------------------------
interface MockUser extends User {
  password: string;
}

const MOCK_USERS: MockUser[] = [
  { id: 1, email: DEMO_ACCOUNT.email, password: DEMO_ACCOUNT.password, name: 'Anna Kowalska', role: 'user' },
  { id: 2, email: 'admin@deskly.pl', password: 'admin123', name: 'Admin Deskly', role: 'admin' },
];

const sleep = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

function toUser({ password: _password, ...user }: MockUser): User {
  return user;
}

async function mockLogin(email: string, password: string): Promise<AuthResult> {
  await sleep(400);
  const found = MOCK_USERS.find(
    (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password,
  );
  if (!found) throw new Error(MSG_INVALID);
  return { token: `mock-token-${found.id}`, user: toUser(found) };
}

async function mockMe(token: string): Promise<User> {
  await sleep(150);
  const id = Number(token.replace('mock-token-', ''));
  const found = MOCK_USERS.find((u) => u.id === id);
  if (!found) throw new Error('Sesja wygasła.');
  return toUser(found);
}

// ---------------------------------------------------------------------------
// Prawdziwy backend (FastAPI + JWT) – jeszcze nietestowany z działającym API.
// ---------------------------------------------------------------------------
async function realMe(token: string): Promise<User> {
  const res = await fetch(`${API_URL}/auth/me`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) throw new Error('Sesja wygasła.');
  return (await res.json()) as User;
}

async function realLogin(email: string, password: string): Promise<AuthResult> {
  let res: Response;
  try {
    res = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      // OAuth2PasswordRequestForm we FastAPI oczekuje pól "username" i "password"
      body: new URLSearchParams({ username: email, password }),
    });
  } catch {
    throw new Error(MSG_NETWORK);
  }
  if (res.status === 400 || res.status === 401) throw new Error(MSG_INVALID);
  if (!res.ok) throw new Error(MSG_GENERIC);

  const data = (await res.json()) as { access_token: string };
  return { token: data.access_token, user: await realMe(data.access_token) };
}

// ---------------------------------------------------------------------------
export const login = (email: string, password: string): Promise<AuthResult> =>
  USE_MOCK ? mockLogin(email, password) : realLogin(email, password);

export const fetchMe = (token: string): Promise<User> =>
  USE_MOCK ? mockMe(token) : realMe(token);