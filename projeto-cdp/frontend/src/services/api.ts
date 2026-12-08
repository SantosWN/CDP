const LOCAL_API_URL = (
  import.meta.env?.VITE_LOCAL_API_URL || 'http://localhost:5000/api'
).replace(/\/+$/, '')

const ONLINE_API_URL = (
  import.meta.env?.VITE_API_URL || 'https://cdp-j8ke.onrender.com/api'
).replace(/\/+$/, '')

const NORMALIZED_ONLINE_URL = ONLINE_API_URL.endsWith('/api')
  ? ONLINE_API_URL
  : `${ONLINE_API_URL}/api`

let resolvedBaseUrl: string | null = null

async function getApiBaseUrl(): Promise<string> {
  if (resolvedBaseUrl) return resolvedBaseUrl

  const isLocalHost =
    window.location.hostname === 'localhost' ||
    window.location.hostname === '127.0.0.1'

  if (!isLocalHost) {
    resolvedBaseUrl = NORMALIZED_ONLINE_URL
    return NORMALIZED_ONLINE_URL
  }

  try {
    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), 1200)

    const res = await fetch(`${LOCAL_API_URL}/health`, {
      method: 'GET',
      signal: controller.signal,
    })

    clearTimeout(timeoutId)
    if (res.ok) {
      resolvedBaseUrl = LOCAL_API_URL
      return LOCAL_API_URL
    }
  } catch {
    // Cai para o servidor online caso o local não esteja no ar
  }

  resolvedBaseUrl = NORMALIZED_ONLINE_URL
  return NORMALIZED_ONLINE_URL
}

export const TOKEN_KEY = 'cdp_token'

export function getStoredToken(): string | null {
  return localStorage.getItem(TOKEN_KEY)
}

export function setStoredToken(token: string): void {
  localStorage.setItem(TOKEN_KEY, token)
}

export function removeStoredToken(): void {
  localStorage.removeItem(TOKEN_KEY)
}

export async function apiFetch<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const baseUrl = await getApiBaseUrl()
  const token = getStoredToken()

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string>),
  }

  if (token) {
    headers['Authorization'] = `Bearer ${token}`
  }

  const normalizedEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`
  const url = `${baseUrl}${normalizedEndpoint}`

  try {
    const response = await fetch(url, { ...options, headers })

    if (response.status === 401) {
      const isAuthEndpoint =
        normalizedEndpoint.startsWith('/auth/login') ||
        normalizedEndpoint.startsWith('/auth/register')

      if (!isAuthEndpoint) {
        removeStoredToken()
        window.dispatchEvent(new CustomEvent('cdp:unauthorized'))
        throw new Error('Sessão expirada. Faça login novamente.')
      }
    }

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.message || data.error || 'Erro na requisição ao servidor.')
    }

    return data as T
  } catch (error: any) {
    if (error?.name === 'TypeError' && String(error?.message).includes('fetch')) {
      const offlineError = new Error('NETWORK_OFFLINE')
      offlineError.name = 'NetworkError'
      throw offlineError
    }
    throw error
  }
}

export const apiRequest = apiFetch
export default apiFetch