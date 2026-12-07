import { useState, type FormEvent } from 'react'
import { authRepository, type AuthUser } from '../services/auth'

type UseLoginOptions = {
  initialMessage?: string
  onAuthenticated: (user: AuthUser) => void
}

export function useLogin({ initialMessage = '', onAuthenticated }: UseLoginOptions) {
  const [mode, setMode] = useState<'signIn' | 'register'>('signIn')
  const [message, setMessage] = useState(initialMessage)
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setMessage('')

    const formData = new FormData(event.currentTarget)
    const email = String(formData.get('email'))
    const password = String(formData.get('password'))
    const name = String(formData.get('name') ?? '').trim()

    if (mode === 'register' && password !== formData.get('passwordConfirmation')) {
      setMessage('As senhas não coincidem.')
      return
    }

    setIsSubmitting(true)
    try {
      const user = mode === 'register'
        ? await authRepository.register(name, email, password)
        : await authRepository.signIn(email, password)
      onAuthenticated(user)
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : 'Não foi possível concluir a autenticação. Tente novamente.',
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  function toggleMode() {
    setMode((currentMode) => currentMode === 'signIn' ? 'register' : 'signIn')
    setMessage('')
  }

  return {
    mode,
    message,
    isSubmitting,
    handleSubmit,
    toggleMode,
  }
}
