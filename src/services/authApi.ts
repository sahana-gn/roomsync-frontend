import type {
  ApiErrorResponse,
  AuthCredentials,
  AuthUser,
  CsrfResponse,
  SignupResponse,
} from '../types/auth';

const AUTH_URL = '/api/v1/auth';

export class ApiError extends Error {
  readonly status: number;
  readonly code: string;
  readonly fieldErrors: Record<string, string[]>;

  constructor(
    status: number,
    message: string,
    code: string,
    fieldErrors: Record<string, string[]> = {},
  ) {
    super(message);

    this.name = 'ApiError';
    this.status = status;
    this.code = code;
    this.fieldErrors = fieldErrors;
  }
}

async function readResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const errorBody = (await response.json().catch(() => null)) as
      | Partial<ApiErrorResponse>
      | null;

    throw new ApiError(
      response.status,
      errorBody?.message ?? 'The request could not be completed.',
      errorBody?.code ?? 'REQUEST_FAILED',
      errorBody?.fieldErrors ?? {},
    );
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return (await response.json()) as T;
}

async function getCsrfToken(): Promise<CsrfResponse> {
  const response = await fetch(`${AUTH_URL}/csrf`, {
    credentials: 'same-origin',
    cache: 'no-store',
    headers: {
      Accept: 'application/json',
    },
  });

  return readResponse<CsrfResponse>(response);
}

async function postWithCsrf<T>(
  path: string,
  credentials?: AuthCredentials,
): Promise<T> {
  const csrf = await getCsrfToken();

  const headers = new Headers({
    Accept: 'application/json',
  });

  headers.set(csrf.headerName, csrf.token);

  if (credentials !== undefined) {
    headers.set('Content-Type', 'application/json');
  }

  const response = await fetch(`${AUTH_URL}${path}`, {
    method: 'POST',
    credentials: 'same-origin',
    headers,
    body:
      credentials === undefined
        ? undefined
        : JSON.stringify(credentials),
  });

  return readResponse<T>(response);
}

export function login(
  credentials: AuthCredentials,
): Promise<AuthUser> {
  return postWithCsrf<AuthUser>('/login', credentials);
}

export function signup(
  credentials: AuthCredentials,
): Promise<SignupResponse> {
  return postWithCsrf<SignupResponse>('/signup', credentials);
}

export function logout(): Promise<void> {
  return postWithCsrf<void>('/logout');
}

export async function getCurrentUser(
  signal?: AbortSignal,
): Promise<AuthUser | null> {
  const response = await fetch(`${AUTH_URL}/me`, {
    credentials: 'same-origin',
    cache: 'no-store',
    signal,
    headers: {
      Accept: 'application/json',
    },
  });

  if (response.status === 401) {
    return null;
  }

  return readResponse<AuthUser>(response);
}