// Base URL da API: Tenta carregar da variável de ambiente VITE_API_URL (Render/Deploy)
// Se não encontrar, faz fallback para o backend local Node.js (http://localhost:5000/api)
const API_BASE_URL = import.meta.env?.VITE_API_URL || 'http://localhost:5000/api'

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

  const url = `${API_BASE_URL}${endpoint.startsWith('/') ? endpoint : `/${endpoint}`}`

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
