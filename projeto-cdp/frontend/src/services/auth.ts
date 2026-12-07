import { apiFetch, setStoredToken, removeStoredToken, getStoredToken } from './api'

export type AuthUser = {
  id: number | string
  nome: string
  email: string
}

export type AuthResponse = {
  user: AuthUser
  token: string
}

export const authRepository = {
  async getCurrentUser(): Promise<AuthUser | null> {
    const token = getStoredToken()
    if (!token) return null

    try {
      const response = await apiFetch<{ user: AuthUser }>('/auth/me')
      return response.user
    } catch (error: any) {
      if (error.message === 'NETWORK_OFFLINE') {
        // Tenta recuperar o usuário salvo no localStorage se estiver offline
        const cachedUser = localStorage.getItem('cdp_cached_user')
        if (cachedUser) {
          return JSON.parse(cachedUser) as AuthUser
        }
      }
      removeStoredToken()
      localStorage.removeItem('cdp_cached_user')
      return null
    }
  },

  async signIn(email: string, senha: string): Promise<AuthUser> {
    const data = await apiFetch<AuthResponse>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, senha }),
    })

    setStoredToken(data.token)
    localStorage.setItem('cdp_cached_user', JSON.stringify(data.user))
    return data.user
  },

  async signUp(nome: string, email: string, senha: string): Promise<AuthUser> {
    const data = await apiFetch<AuthResponse>('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ nome, email, senha }),
    })

    setStoredToken(data.token)
    localStorage.setItem('cdp_cached_user', JSON.stringify(data.user))
    return data.user
  },

  async signOut(): Promise<void> {
    removeStoredToken()
    localStorage.removeItem('cdp_cached_user')
  },
}
