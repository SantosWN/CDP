import { TOKEN_KEY, removeStoredToken } from '../services/api'

export const SESSION_CHANGE_EVENT = 'cdp:session-changed'

export function hasActiveSession(): boolean {
  const token = localStorage.getItem(TOKEN_KEY)
  return Boolean(token && token.trim().length > 0)
}

export function clearSessionStorage(): void {
  removeStoredToken()

  // Remove eventuais chaves de sessão/usuário salvas no storage
  const keysToRemove: string[] = []
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i)
    if (key && (key.startsWith('cdp_user') || key.startsWith('cdp_session'))) {
      keysToRemove.push(key)
    }
  }
  keysToRemove.forEach((key) => localStorage.removeItem(key))

  sessionStorage.clear()
  window.dispatchEvent(new CustomEvent(SESSION_CHANGE_EVENT, { detail: { authenticated: false } }))
}

export function installSessionGuard(onUnauthorized?: () => void): () => void {
  const enforceSession = () => {
    const authenticated = hasActiveSession()
    window.dispatchEvent(
      new CustomEvent(SESSION_CHANGE_EVENT, { detail: { authenticated } })
    )

    if (!authenticated && onUnauthorized) {
      onUnauthorized()
    }
  }

  // Dispara ao carregar a página e também quando volta pelo botão "Voltar" (bfcache)
  const handlePageShow = (event: PageTransitionEvent) => {
    if (event.persisted || !hasActiveSession()) {
      enforceSession()
    }
  }

  const handlePopState = () => {
    enforceSession()
  }

  const handleStorage = (event: StorageEvent) => {
    if (event.key === TOKEN_KEY) {
      enforceSession()
    }
  }

  window.addEventListener('pageshow', handlePageShow)
  window.addEventListener('popstate', handlePopState)
  window.addEventListener('storage', handleStorage)

  // Checagem inicial
  enforceSession()

  // Função de limpeza caso o componente/guard seja desmontado
  return () => {
    window.removeEventListener('pageshow', handlePageShow)
    window.removeEventListener('popstate', handlePopState)
    window.removeEventListener('storage', handleStorage)
  }
}