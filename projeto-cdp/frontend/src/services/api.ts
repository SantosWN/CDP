export class ApiError extends Error {
  readonly status: number

  constructor(
    message: string,
    status: number,
  ) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:5000/api')
  .replace(/\/+$/, '')
const TOKEN_KEY = 'cdp.auth.token.v1'

export function getAuthToken(): string | null {
  return window.localStorage.getItem(TOKEN_KEY)
}

export function saveAuthToken(token: string): void {
  window.localStorage.setItem(TOKEN_KEY, token)
}

export function clearAuthToken(): void {
  window.localStorage.removeItem(TOKEN_KEY)
}

export async function apiRequest<T>(
  path: string,
  options: RequestInit = {},
): Promise<T> {
  const headers = new Headers(options.headers)
  headers.set('Accept', 'application/json')
  if (options.body !== undefined) headers.set('Content-Type', 'application/json')

  const token = getAuthToken()
  if (token) headers.set('Authorization', `Bearer ${token}`)

  const response = await fetch(`${API_BASE_URL}${path}`, { ...options, headers })
  let payload: unknown

  try {
    payload = await response.json()
  } catch {
    throw new ApiError('O servidor retornou uma resposta inválida.', response.status)
  }

  if (!response.ok) {
    const body = payload as { error?: unknown }
    if (response.status === 401) {
      clearAuthToken()
      window.dispatchEvent(new Event('cdp:unauthorized'))
    }
    throw new ApiError(
      typeof body.error === 'string' ? body.error : `Erro HTTP ${response.status}.`,
      response.status,
    )
  }

  return payload as T
}
