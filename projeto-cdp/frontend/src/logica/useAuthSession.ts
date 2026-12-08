import { useEffect, useState } from 'react'
import { authRepository, type AuthUser } from '../services/auth'
import {
  clearSessionStorage,
  hasActiveSession,
  installSessionGuard,
} from '../services/sessionGuard'

export function useAuthSession() {
  const [currentUser, setCurrentUser] = useState<AuthUser | null>()
  const [authMessage, setAuthMessage] = useState('')

  useEffect(() => {
    let active = true

    const syncSessionState = () => {
      if (!active) return
      if (!hasActiveSession()) {
        setCurrentUser(null)
      }
    }

    const handleUnauthorized = () => {
      if (!active) return
      clearSessionStorage()
      setCurrentUser(null)
      setAuthMessage('Sua sessão expirou. Entre novamente.')
    }

    window.addEventListener('cdp:unauthorized', handleUnauthorized)
    const uninstallGuard = installSessionGuard(syncSessionState)

    authRepository
      .getCurrentUser()
      .then((user) => {
        if (!active) return
        if (!user && !hasActiveSession()) {
          setCurrentUser(null)
          return
        }
        setCurrentUser(user)
      })
      .catch(() => {
        if (!active) return
        if (!hasActiveSession()) {
          setCurrentUser(null)
        } else {
          setAuthMessage('Não foi possível carregar a sessão. Entre novamente.')
          setCurrentUser(null)
        }
      })

    return () => {
      active = false
      window.removeEventListener('cdp:unauthorized', handleUnauthorized)
      uninstallGuard()
    }
  }, [])

  function handleAuthenticated(user: AuthUser) {
    setAuthMessage('')
    setCurrentUser(user)
  }

  async function handleSignOut() {
    try {
      await authRepository.signOut()
    } catch {
      // Mesmo se o signOut remoto/async falhar, garantimos a limpeza local
    } finally {
      clearSessionStorage()
      setAuthMessage('')
      setCurrentUser(null)
    }
  }

  return {
    currentUser,
    authMessage,
    handleAuthenticated,
    handleSignOut,
  }
}