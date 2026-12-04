export const AUTH_USERS_KEY = 'desenrola:users';
export const AUTH_SESSION_KEY = 'desenrola:session';

export const CARGOS = ['Cozinha', 'Salão', 'Gerência'];

export const DEMO_CREDENTIALS = {
  email: 'equipe@desenrola.com.br',
  senha: 'desenrola23',
};

const DEMO_USER = {
  id: 'demo-gerencia',
  nome: 'Carlos Eduardo',
  email: DEMO_CREDENTIALS.email,
  senha: DEMO_CREDENTIALS.senha,
  cargo: 'Gerência',
  createdAt: '2025-09-05T20:45:00.000Z',
};

function getStorage(type) {
  if (typeof window === 'undefined') return null;

  try {
    return type === 'local' ? window.localStorage : window.sessionStorage;
  } catch {
    return null;
  }
}

function readStorage(storage, key, fallback) {
  if (!storage) return fallback;

  try {
    const raw = storage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(storage, key, value) {
  if (!storage) return false;

  try {
    storage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

function removeStorage(storage, key) {
  if (!storage) return;

  try {
    storage.removeItem(key);
  } catch {
    // Armazenamento indisponível: a sessão simplesmente não persiste.
  }
}

export function normalizeEmail(email) {
  return String(email ?? '').trim().toLowerCase();
}

export function toPublicUser(user) {
  if (!user) return null;

  return {
    id: user.id,
    nome: user.nome,
    email: user.email,
    cargo: user.cargo,
    createdAt: user.createdAt,
  };
}

export function isGerencia(user) {
  return user?.cargo === 'Gerência';
}

function readUsers() {
  const storage = getStorage('local');
  const storedUsers = readStorage(storage, AUTH_USERS_KEY, []);
  const users = Array.isArray(storedUsers) ? storedUsers : [];

  const hasDemoUser = users.some(
    (user) => normalizeEmail(user.email) === DEMO_CREDENTIALS.email
  );

  if (!hasDemoUser) {
    const nextUsers = [DEMO_USER, ...users];
    writeStorage(storage, AUTH_USERS_KEY, nextUsers);
    return nextUsers;
  }

  return users;
}

export function registerUser({ nome, email, senha, cargo }) {
  const users = readUsers();
  const normalizedEmail = normalizeEmail(email);

  const emailAlreadyExists = users.some(
    (user) => normalizeEmail(user.email) === normalizedEmail
  );

  if (emailAlreadyExists) {
    return {
      ok: false,
      error: 'Já existe uma conta vinculada a este e-mail funcional.',
    };
  }

  const user = {
    id:
      typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
        ? crypto.randomUUID()
        : `user-${Date.now()}-${Math.random().toString(16).slice(2)}`,
    nome: String(nome ?? '').trim(),
    email: normalizedEmail,
    senha: String(senha ?? ''),
    cargo,
    createdAt: new Date().toISOString(),
  };

  const saved = writeStorage(getStorage('local'), AUTH_USERS_KEY, [...users, user]);

  if (!saved) {
    return {
      ok: false,
      error: 'Não foi possível salvar o cadastro neste navegador. Verifique o armazenamento local.',
    };
  }

  return { ok: true, user: toPublicUser(user) };
}

export function authenticate(email, senha) {
  const normalizedEmail = normalizeEmail(email);
  const user = readUsers().find(
    (candidate) =>
      normalizeEmail(candidate.email) === normalizedEmail &&
      candidate.senha === String(senha ?? '')
  );

  return toPublicUser(user);
}

export function saveSession(user, remember = true) {
  const session = {
    ...toPublicUser(user),
    remember: Boolean(remember),
    authenticatedAt: new Date().toISOString(),
  };

  clearSession();

  const storage = getStorage(remember ? 'local' : 'session');
  writeStorage(storage, AUTH_SESSION_KEY, session);
}

export function getSession() {
  const localSession = readStorage(getStorage('local'), AUTH_SESSION_KEY, null);
  const sessionSession = readStorage(getStorage('session'), AUTH_SESSION_KEY, null);
  const session = [localSession, sessionSession].find(
    (candidate) => candidate?.email && candidate?.cargo
  );

  if (!session) return null;

  return toPublicUser(session);
}

export function clearSession() {
  removeStorage(getStorage('local'), AUTH_SESSION_KEY);
  removeStorage(getStorage('session'), AUTH_SESSION_KEY);
}
