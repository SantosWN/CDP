import { apiRequest, clearAuthToken, saveAuthToken } from './api'

export type AuthUser = {
  id: string
  nome: string
  email: string
}

export interface AuthRepository {
  register(nome: string, email: string, password: string): Promise<AuthUser>
  signIn(email: string, password: string): Promise<AuthUser>
  getCurrentUser(): Promise<AuthUser | null>
  signOut(): Promise<void>
}

type AuthResponse = {
  user: { id: string | number; nome: string; email: string }
  token: string
}

const SESSION_KEY = 'cdp.auth.session.v1'

function saveSession(response: AuthResponse): AuthUser {
  const user = {
    id: String(response.user.id),
    nome: response.user.nome,
    email: response.user.email,
  }
  saveAuthToken(response.token)
  window.localStorage.setItem(SESSION_KEY, JSON.stringify(user))
  return user
}

export async function login(email: string, senha: string): Promise<AuthUser> {
  // Entra na conta e guarda o token para as próximas chamadas.
  const response = await apiRequest<AuthResponse>('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, senha }),
  })
  return saveSession(response)
}

export async function registrar(
  nome: string,
  email: string,
  senha: string,
): Promise<AuthUser> {
  // Cria a conta e inicia a sessão com o token retornado.
  const response = await apiRequest<AuthResponse>('/auth/register', {
    method: 'POST',
    body: JSON.stringify({ nome, email, senha }),
  })
  return saveSession(response)
}

class ApiAuthRepository implements AuthRepository {
  register(nome: string, email: string, password: string): Promise<AuthUser> {
    return registrar(nome, email, password)
  }

  signIn(email: string, password: string): Promise<AuthUser> {
    return login(email, password)
  }

  async getCurrentUser(): Promise<AuthUser | null> {
    if (!window.localStorage.getItem('cdp.auth.token.v1')) return null

    const serialized = window.localStorage.getItem(SESSION_KEY)
    if (!serialized) return null

    const user: unknown = JSON.parse(serialized)
    if (typeof user !== 'object' || user === null) {
      throw new Error('Os dados locais da sessão estão inválidos. Entre novamente.')
    }
    const session = user as Record<string, unknown>
    if (
      typeof session.id !== 'string'
      || typeof session.nome !== 'string'
      || typeof session.email !== 'string'
    ) {
      throw new Error('Os dados locais da sessão estão inválidos. Entre novamente.')
    }

    return {
      id: session.id,
      nome: session.nome,
      email: session.email,
    }
  }

  async signOut(): Promise<void> {
    clearAuthToken()
    window.localStorage.removeItem(SESSION_KEY)
  }
}

export const authRepository: AuthRepository = new ApiAuthRepository()
