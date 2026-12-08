import type { AuthUser } from '../services/auth'
import { useLogin } from '../logica/useLogin'
import Footer from './footer'
import './login.css'

type LoginProps = {
  initialMessage?: string
  onAuthenticated: (user: AuthUser) => void
}

function Login({ initialMessage = '', onAuthenticated }: LoginProps) {
  const {
    isRegisterMode,
    nome,
    email,
    senha,
    confirmarSenha,
    errorMessage: message,
    loading: isSubmitting,
    setNome,
    setEmail,
    setSenha,
    setConfirmarSenha,
    handleSubmit,
    toggleMode,
  } = useLogin(onAuthenticated)

  const mode = isRegisterMode ? 'register' : 'signIn'

  return (
    <div className="login-layout">
      <main className="login-page">
        <section className="login-card">
          <div className="login-brand">
            <img
              className="login-brand-icon"
              src="./public/favicon64x64.ico"
              alt=""
              aria-hidden="true"
              width={64}
              height={64}
            />
            <span className="login-brand-name">
              CD<span className="login-brand-accent">P</span>
            </span>
          </div>
          <div className="login-intro">
            <p className="login-kicker">CONTROLE DE DESPESAS PESSOAL</p>
            <h1>{mode === 'signIn' ? 'Bem-vindo de volta' : 'Crie sua conta'}</h1>
            <p>
              {mode === 'signIn'
                ? 'Entre para acompanhar suas receitas e despesas em um só lugar.'
                : 'Cadastre-se para começar a organizar suas finanças.'}
            </p>
          </div>
          <form className="login-form" onSubmit={handleSubmit}>
            {mode === 'register' && (
              <label className="login-field">
                <span>Nome</span>
                <input
                  autoComplete="name"
                  name="name"
                  type="text"
                  required
                  placeholder="Seu nome"
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                />
              </label>
            )}
            <label className="login-field">
              <span>E-mail</span>
              <input
                autoComplete="email"
                name="email"
                type="email"
                required
                placeholder="voce@exemplo.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </label>
            <label className="login-field">
              <span>Senha</span>
              <input
                autoComplete="current-password"
                name="password"
                type="password"
                required
                minLength={mode === 'register' ? 8 : undefined}
                placeholder="Digite sua senha"
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
              />
            </label>
            {mode === 'register' && (
              <label className="login-field">
                <span>Confirme a senha</span>
                <input
                  autoComplete="new-password"
                  name="passwordConfirmation"
                  type="password"
                  required
                  minLength={8}
                  placeholder="Digite a senha novamente"
                  value={confirmarSenha}
                  onChange={(e) => setConfirmarSenha(e.target.value)}
                />
              </label>
            )}
            <button className="login-submit-button" type="submit" disabled={isSubmitting}>
              {isSubmitting
                ? 'Aguarde...'
                : mode === 'signIn'
                  ? 'Entrar'
                  : 'Criar conta'}
            </button>
            {(message || initialMessage) && (
              <p className="login-message" role="alert">{message || initialMessage}</p>
            )}
          </form>
          <div className="login-footer">
            <span>
              {mode === 'signIn' ? 'Ainda não tem uma conta?' : 'Já tem uma conta?'}
            </span>
            <button
              className="login-demo-link"
              type="button"
              onClick={toggleMode}
            >
              {mode === 'signIn' ? 'Criar conta' : 'Voltar para entrar'}
            </button>
            <p className="login-storage-note">
              Seus dados ficam associados à sua conta no CDP.
            </p>
          </div>
          <Footer />
        </section>
      </main>
    </div>
  )
}

export default Login