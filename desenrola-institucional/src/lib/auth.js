import { ApiError, loginRequest, logoutRequest, registerRequest } from './api';

export const AUTH_SESSION_KEY = 'desenrola:session';

export const CARGO_ADMIN = 'ADMINISTRADOR';
export const CARGO_GARCOM = 'GARCOM';
export const CARGO_COZINHEIRO = 'COZINHEIRO';

/**
 * O enum Cargo do back-end atual possui apenas GESTOR e GARCOM.
 * A UI mantém os nomes do domínio (Administrador, Garçom e Cozinheiro)
 * e converte para o valor aceito pela API no envio do cadastro.
 */
export const CARGOS = [
  {
    value: CARGO_ADMIN,
    label: 'Administrador / Gerência',
    apiValue: 'GESTOR',
  },
  {
    value: CARGO_GARCOM,
    label: 'Garçom / Salão',
    apiValue: 'GARCOM',
  },
  {
    value: CARGO_COZINHEIRO,
    label: 'Cozinheiro / Cozinha',
    apiValue: 'COZINHEIRO',
    disabled: true,
    disabledReason:
      'O back-end atual não aceita o cargo COZINHEIRO. Selecione Administrador ou Garçom.',
  },
];

const CARGO_LABELS = {
  [CARGO_ADMIN]: 'Administrador',
  [CARGO_GARCOM]: 'Garçom',
  [CARGO_COZINHEIRO]: 'Cozinheiro',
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

export function cargoLabel(cargo) {
  return CARGO_LABELS[cargo] || cargo || 'Equipe';
}

export function findCargo(value) {
  return CARGOS.find((cargo) => cargo.value === value) || null;
}

export function toPublicUser(user) {
  if (!user) return null;

  return {
    id: user.id ?? user.userId ?? null,
    nome: user.nome ?? '',
    email: user.email ?? '',
    cargo: user.cargo ?? null,
    cargoLabel: cargoLabel(user.cargo),
    token: user.token ?? null,
    expiresAt: user.expiresAt ?? null,
    remember: Boolean(user.remember),
    authenticatedAt: user.authenticatedAt ?? null,
  };
}

export function isGerencia(user) {
  return [CARGO_ADMIN, 'GESTOR', 'Gerência'].includes(user?.cargo);
}

function decodeBase64Url(value) {
  const base64 = value.replace(/-/g, '+').replace(/_/g, '/');
  const padded = base64.padEnd(base64.length + ((4 - (base64.length % 4)) % 4), '=');
  const binary = window.atob(padded);
  const bytes = Uint8Array.from(binary, (character) => character.charCodeAt(0));

  return new TextDecoder().decode(bytes);
}

export function decodeJwt(token) {
  if (!token || token.split('.').length < 2) return null;

  try {
    return JSON.parse(decodeBase64Url(token.split('.')[1]));
  } catch {
    return null;
  }
}

function cargoFromToken(payload) {
  const authorities = String(payload?.authorities ?? '')
    .split(',')
    .map((authority) => authority.trim().replace(/^ROLE_/, '').toUpperCase())
    .filter(Boolean);

  if (authorities.includes(CARGO_ADMIN) || authorities.includes('GESTOR')) {
    return CARGO_ADMIN;
  }

  if (authorities.includes(CARGO_COZINHEIRO)) return CARGO_COZINHEIRO;
  if (authorities.includes(CARGO_GARCOM)) return CARGO_GARCOM;

  return null;
}

function userFromLoginResponse(data) {
  if (!data?.token) {
    throw new ApiError('O servidor não retornou o token de autenticação.', { status: 500 });
  }

  const payload = decodeJwt(data.token);
  const cargo = cargoFromToken(payload);

  if (!cargo) {
    throw new ApiError(
      'Não foi possível identificar o cargo do usuário no token de acesso.',
      { status: 500 }
    );
  }

  return {
    id: data.userId ?? payload?.userId ?? null,
    nome: data.nome ?? '',
    email: data.email ?? '',
    cargo,
    cargoLabel: cargoLabel(cargo),
    token: data.token,
    expiresAt: Number.isFinite(Number(payload?.exp)) ? Number(payload.exp) * 1000 : null,
  };
}

function includesAny(text, terms) {
  return terms.some((term) => text.includes(term));
}

function friendlyLoginError(error) {
  if (!(error instanceof ApiError)) return error;
  if (error.status === 0) return error;

  const raw = `${error.message} ${JSON.stringify(error.body ?? '')}`.toLowerCase();

  if (
    error.status === 401 ||
    includesAny(raw, ['bad credentials', 'usuário ou senha inválidos', 'usuario ou senha invalidos'])
  ) {
    return new ApiError('E-mail ou senha inválidos. Confira os dados e tente novamente.', {
      status: error.status,
      body: error.body,
    });
  }

  if (error.status === 403 || includesAny(raw, ['inativo', 'disabled'])) {
    return new ApiError(
      'Este usuário está inativo ou sem permissão de acesso. Procure a gerência.',
      { status: error.status, body: error.body }
    );
  }

  if (error.status === 400) {
    return new ApiError('E-mail ou senha inválidos. Confira os dados e tente novamente.', {
      status: error.status,
      body: error.body,
    });
  }

  return new ApiError('Não foi possível entrar no portal. Tente novamente em instantes.', {
    status: error.status,
    body: error.body,
  });
}

function friendlyRegisterError(error) {
  if (!(error instanceof ApiError)) return error;
  if (error.status === 0) return error;

  const raw = `${error.message} ${JSON.stringify(error.body ?? '')}`.toLowerCase();

  if (
    error.status === 409 ||
    includesAny(raw, ['duplicate', 'uk_usuarios_email', 'já existe', 'ja existe'])
  ) {
    return new ApiError('Já existe uma conta vinculada a este e-mail funcional.', {
      status: 409,
      body: error.body,
      field: 'email',
    });
  }

  if (error.status === 400) {
    return new ApiError('Dados inválidos. Confira nome, e-mail, senha e cargo.', {
      status: 400,
      body: error.body,
    });
  }

  return new ApiError('Não foi possível concluir o cadastro. Verifique os dados e tente novamente.', {
    status: error.status,
    body: error.body,
  });
}

export async function login(email, senha) {
  try {
    const data = await loginRequest({ email: normalizeEmail(email), senha });
    return userFromLoginResponse(data);
  } catch (error) {
    throw friendlyLoginError(error);
  }
}

export async function registerUser({ nome, email, senha, cargo }) {
  const selectedCargo = findCargo(cargo);

  if (!selectedCargo) {
    throw new ApiError('Selecione um cargo válido.', { field: 'cargo' });
  }

  if (selectedCargo.disabled) {
    throw new ApiError(selectedCargo.disabledReason, { field: 'cargo' });
  }

  try {
    await registerRequest({
      nome: String(nome ?? '').trim(),
      email: normalizeEmail(email),
      senha: String(senha ?? ''),
      cargo: selectedCargo.apiValue,
    });
  } catch (error) {
    throw friendlyRegisterError(error);
  }

  try {
    return await login(email, senha);
  } catch (error) {
    throw new ApiError(
      'Cadastro realizado com sucesso, mas não foi possível entrar automaticamente. Use a aba Entrar.',
      { status: error.status, body: error.body, cause: error }
    );
  }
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

function isExpired(session) {
  if (!session?.expiresAt) return false;

  const expiresAt = Number(session.expiresAt);
  return Number.isFinite(expiresAt) && Date.now() >= expiresAt;
}

export function getSession() {
  const localSession = readStorage(getStorage('local'), AUTH_SESSION_KEY, null);
  const sessionSession = readStorage(getStorage('session'), AUTH_SESSION_KEY, null);
  const candidates = [localSession, sessionSession].filter(Boolean);

  const session = candidates.find(
    (candidate) =>
      candidate?.token &&
      candidate?.email &&
      candidate?.cargo &&
      !isExpired(candidate)
  );

  if (!session) {
    if (candidates.length > 0) clearSession();
    return null;
  }

  return toPublicUser(session);
}

export function clearSession() {
  removeStorage(getStorage('local'), AUTH_SESSION_KEY);
  removeStorage(getStorage('session'), AUTH_SESSION_KEY);
}

export async function logout() {
  const session = getSession();

  if (session?.token) {
    try {
      await logoutRequest(session.token);
    } catch {
      // Logout local continua mesmo se a API estiver indisponível.
    }
  }

  clearSession();
}
