import { useEffect, useState } from 'react'
import { authRepository, type AuthUser } from '../services/auth'

export function useAuthSession() {
  const [currentUser, setCurrentUser] = useState<AuthUser | null>()
  const [authMessage, setAuthMessage] = useState('')

  useEffect(() => {
    let active = true
    const handleUnauthorized = () => {
      setCurrentUser(null)
      setAuthMessage('Sua sessão expirou. Entre novamente.')
    }
    window.addEventListener('cdp:unauthorized', handleUnauthorized)
    authRepository.getCurrentUser()
      .then((user) => {
        if (active) setCurrentUser(user)
      })
      .catch(() => {
        if (active) {
          setAuthMessage('Não foi possível carregar a sessão. Entre novamente.')
          setCurrentUser(null)
        }
      })

    return () => {
      active = false
      window.removeEventListener('cdp:unauthorized', handleUnauthorized)
    }
  }, [])

  function handleAuthenticated(user: AuthUser) {
    setAuthMessage('')
    setCurrentUser(user)
  }

  async function handleSignOut() {
    try {
      await authRepository.signOut()
      setCurrentUser(null)
    } catch {
      setAuthMessage('Não foi possível encerrar a sessão. Tente novamente.')
    }
  }

  return {
    currentUser,
    authMessage,
    handleAuthenticated,
    handleSignOut,
  }
}
