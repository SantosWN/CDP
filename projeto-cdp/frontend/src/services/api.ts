const LOCAL_API_URL = 'http://localhost:5000/api'
const ONLINE_API_URL = (
  import.meta.env?.VITE_API_URL || 'https://cdp-v47j.onrender.com/api'
).replace(/\/+$/, '')

// Garante que a URL online termine com /api caso no .env esteja apenas https://cdp-v47j.onrender.com
const NORMALIZED_ONLINE_URL = ONLINE_API_URL.endsWith('/api')
  ? ONLINE_API_URL
  : `${ONLINE_API_URL}/api`

let resolvedBaseUrl: string | null = null

async function getApiBaseUrl(): Promise<string> {
  if (resolvedBaseUrl) return resolvedBaseUrl

  // Se estiver rodando fora do localhost (ex: app já publicado), usa direto a API online
  const isLocalHost =
    window.location.hostname === 'localhost' ||
    window.location.hostname === '127.0.0.1'

  if (!isLocalHost) {
    resolvedBaseUrl = NORMALIZED_ONLINE_URL
    return resolvedBaseUrl
  }

  // No ambiente local, testa rapidamente se o backend local (porta 5000) está ativo
  try {
    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), 1200)

    await fetch(`${LOCAL_API_URL}/health`, {
      method: 'GET',
      signal: controller.signal,
    })

    clearTimeout(timeoutId)
    resolvedBaseUrl = LOCAL_API_URL
  } catch {
    // Se o servidor local não responder em 1.2s, usa o servidor online do Render
    resolvedBaseUrl = NORMALIZED_ONLINE_URL
  }

  return resolvedBaseUrl ?? NORMALIZED_ONLINE_URL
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

  const config: RequestInit = {
    ...options,
    headers,
  }

  const normalizedEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`
  const url = `${baseUrl}${normalizedEndpoint}`

  try {
    const response = await fetch(url, config)

    if (response.status === 401) {
      removeStoredToken()
      window.dispatchEvent(new CustomEvent('cdp:unauthorized'))
      throw new Error('Sessão expirada. Faça login novamente.')
    }

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.message || data.error || 'Erro na requisição ao servidor.')
    }

    return data as T
  } catch (error: any) {
    // Se for erro de rede (offline / backend fora), relança com flag identificadora
    if (error.name === 'TypeError' && error.message.includes('fetch')) {
      const offlineError = new Error('NETWORK_OFFLINE')
      offlineError.name = 'NetworkError'
      throw offlineError
    }
    throw error
  }
}