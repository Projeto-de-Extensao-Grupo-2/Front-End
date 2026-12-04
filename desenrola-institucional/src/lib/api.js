const DEFAULT_API_URL = 'http://localhost:8080';

export const API_BASE_URL = (import.meta.env.VITE_API_URL || DEFAULT_API_URL).replace(/\/+$/, '');

export class ApiError extends Error {
  constructor(message, { status = 0, body = null, field = null, cause = null } = {}) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.body = body;
    this.field = field;
    this.cause = cause;
  }
}

function parseBody(text) {
  if (!text) return null;

  try {
    return JSON.parse(text);
  } catch {
    return { message: text };
  }
}

function messageFromBody(body) {
  if (!body) return '';

  if (Array.isArray(body.errors) && body.errors.length > 0) {
    return body.errors
      .map((error) => error.defaultMessage || error.message)
      .filter(Boolean)
      .join(' ');
  }

  if (typeof body.message === 'string') return body.message;
  if (typeof body.error === 'string') return body.error;

  return '';
}

async function request(path, { method = 'GET', body, token } = {}) {
  const headers = { Accept: 'application/json' };

  if (body !== undefined) headers['Content-Type'] = 'application/json';
  if (token) headers.Authorization = `Bearer ${token}`;

  let response;

  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      method,
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  } catch (cause) {
    throw new ApiError(
      'Não foi possível conectar ao servidor. Verifique se o back-end está em execução.',
      { cause }
    );
  }

  const text = await response.text();
  const data = parseBody(text);

  if (!response.ok) {
    throw new ApiError(
      messageFromBody(data) || `Falha na requisição (${response.status}).`,
      { status: response.status, body: data }
    );
  }

  return data;
}

export function loginRequest({ email, senha }) {
  return request('/usuarios/login', {
    method: 'POST',
    body: { email, senha },
  });
}

export function registerRequest({ nome, email, senha, cargo }) {
  return request('/usuarios', {
    method: 'POST',
    body: { nome, email, senha, cargo },
  });
}

export function logoutRequest(token) {
  return request('/usuarios/logout', {
    method: 'POST',
    token,
  });
}
