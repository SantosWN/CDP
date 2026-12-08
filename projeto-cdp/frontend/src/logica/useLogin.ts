import { useState } from 'react'
import { authRepository, type AuthUser } from '../services/auth'

export function useLogin(onSuccess?: (user: AuthUser) => void) {
  const [isRegisterMode, setIsRegisterMode] = useState(false)
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [confirmarSenha, setConfirmarSenha] = useState('')
  const [loading, setLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  function toggleMode() {
    setIsRegisterMode((prev) => !prev)
    setErrorMessage('')
    setSenha('')
    setConfirmarSenha('')
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setErrorMessage('')

    if (!email || !senha) {
      setErrorMessage('Preencha email e senha.')
      return
    }

    if (isRegisterMode) {
      if (!nome.trim()) {
        setErrorMessage('Preencha seu nome para criar a conta.')
        return
      }
      if (senha !== confirmarSenha) {
        setErrorMessage('As senhas não coincidem.')
        return
      }
    }

    setLoading(true)

    try {
      let user: AuthUser
      if (isRegisterMode) {
        user = await authRepository.signUp(nome, email, senha)
      } else {
        user = await authRepository.signIn(email, senha)
      }

      setLoading(false)
      if (onSuccess) {
        onSuccess(user)
      }
    } catch (err: any) {
      setLoading(false)
      setErrorMessage(err.message || 'Ocorreu um erro ao autenticar. Tente novamente.')
    }
  }

  return {
    isRegisterMode,
    nome,
    email,
    senha,
    confirmarSenha,
    loading,
    errorMessage,
    setNome,
    setEmail,
    setSenha,
    setConfirmarSenha,
    toggleMode,
    handleSubmit,
  }
}