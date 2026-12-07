import { useEffect, useMemo, useState, type FormEvent } from 'react'
import './App.css'
import Despesa from './components/despesa'
import DistribuicaoDespesas from './components/distribuicao-despesas'
import Footer from './components/footer'
import Header from './components/header'
import HistoricoLancamentos from './components/historico-lancamentos'
import Login from './components/login'
import NovoLancamento from './components/novo-lancamento'
import Receita from './components/receita'
import Saldo from './components/saldo'
import {
  calculateExpensesByCategory,
} from './logica/distribuicao-despesas'
import { calculateBalance } from './logica/saldo'
import {
  calculateTransactionTotals,
  filterTransactionsByMonth,
  type Transaction,
  type TransactionType,
} from './logica/transacoes'
import {
  criarMovimentacao,
  listarCategorias,
  listarMovimentacoes,
  sincronizarMovimentacoes,
  type Category,
  type Movement,
} from './services/movimentacoes'
import {
  listCachedCategories,
  listPendingMovements,
  removePendingMovement,
  saveCachedCategories,
  savePendingMovement,
  type PendingMovement,
} from './services/offlineDb'
import { formatCentavos, toCentavos } from './services/money'
import { useAuthSession } from './logica/useAuthSession'

const currentMonth = () => {
  const now = new Date()
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`
}

function isNetworkError(error: unknown): boolean {
  return !navigator.onLine || error instanceof TypeError
}

function toTransaction(movement: Movement): Transaction {
  return {
    id: String(movement.id),
    description: movement.descricao,
    amountCentavos: Number(movement.valor_centavos),
    date: movement.data_movimentacao.slice(0, 10),
    category: movement.categoria_nome,
    type: movement.tipo,
  }
}

function toPendingTransaction(movement: PendingMovement): Transaction {
  return {
    id: movement.uuid_local,
    description: movement.descricao,
    amountCentavos: movement.valor_centavos,
    date: movement.data_movimentacao,
    category: movement.categoria_nome,
    type: movement.tipo,
    pending: true,
  }
}

function App() {
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [month, setMonth] = useState(currentMonth)
  const [type, setType] = useState<TransactionType>('despesa')
  const [feedback, setFeedback] = useState('')
  const {
    currentUser,
    authMessage,
    handleAuthenticated,
    handleSignOut,
  } = useAuthSession()

  const monthTransactions = useMemo(
    () => filterTransactionsByMonth(transactions, month),
    [month, transactions],
  )

  const { income, expenses } = calculateTransactionTotals(monthTransactions)
  const balance = calculateBalance(income, expenses)
  const expensesByCategory = calculateExpensesByCategory(
    monthTransactions,
    categories.filter((category) => category.tipo === 'despesa').map((category) => category.nome),
  )

  useEffect(() => {
    if (!currentUser) return
    const userId = String(currentUser.id)
    let active = true

    async function refreshDashboard(syncPending: boolean) {
      try {
        let notice = ''
        if (syncPending && navigator.onLine) {
          const pending = await listPendingMovements(userId)
          if (pending.length > 0) {
            const result = await sincronizarMovimentacoes(pending)
            const outcomes = new Map(result.detalhes.map((detail) => [detail.uuid_local, detail.status]))
            await Promise.all(
              pending
                .filter((movement) => {
                  const status = outcomes.get(movement.uuid_local)
                  return status === 'sucesso' || status === 'duplicado_ignorado'
                })
                .map((movement) => removePendingMovement(movement.uuid_local)),
            )
            const failedCount = result.detalhes.filter((detail) => detail.status === 'erro').length
            if (failedCount > 0) {
              notice = `${failedCount} lançamento(s) offline não puderam ser sincronizados.`
            }
          }
        }

        let remoteCategories: Category[]
        try {
          remoteCategories = await listarCategorias()
          await saveCachedCategories(userId, remoteCategories)
        } catch (error) {
          if (!isNetworkError(error)) throw error
          remoteCategories = await listCachedCategories(userId)
          notice = 'Sem conexão: exibindo categorias salvas para uso offline.'
        }

        let remoteMovements: Movement[] = []
        try {
          remoteMovements = await listarMovimentacoes()
        } catch (error) {
          if (!isNetworkError(error)) throw error
          notice = 'Sem conexão: os lançamentos novos serão sincronizados quando a conexão voltar.'
        }

        const pending = await listPendingMovements(userId)
        if (active) {
          setCategories(remoteCategories)
          setTransactions([
            ...pending.map(toPendingTransaction),
            ...remoteMovements.map(toTransaction),
          ])
          setFeedback(notice)
        }
      } catch (error) {
        if (active) {
          setFeedback(
            error instanceof Error
              ? error.message
              : 'Não foi possível carregar os dados do painel.',
          )
        }
      }
    }

    const handleOnline = () => {
      void refreshDashboard(true)
    }

    void refreshDashboard(true)
    window.addEventListener('online', handleOnline)
    return () => {
      active = false
      window.removeEventListener('online', handleOnline)
    }
  }, [currentUser])

  if (currentUser === undefined) {
    return <main className="auth-loading" aria-live="polite">Carregando sessão...</main>
  }

  if (!currentUser) {
    return (
      <Login
        initialMessage={authMessage}
        onAuthenticated={handleAuthenticated}
      />
    )
  }

  const userId = String(currentUser.id)

  async function addTransaction(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const formData = new FormData(form)
    const categoryId = Number(formData.get('categoria'))
    const category = categories.find((item) => item.id === categoryId)

    if (!category || category.tipo !== type) {
      setFeedback('Selecione uma categoria válida para este tipo de lançamento.')
      return
    }

    let amountCentavos: number
    try {
      amountCentavos = toCentavos(String(formData.get('valor')))
    } catch (error) {
      setFeedback(error instanceof Error ? error.message : 'Informe um valor válido.')
      return
    }

    if (amountCentavos <= 0) {
      setFeedback('O valor deve ser maior que zero.')
      return
    }

    const movement: PendingMovement = {
      uuid_local: crypto.randomUUID(),
      owner_id: userId,
      descricao: String(formData.get('descricao')).trim(),
      valor_centavos: amountCentavos,
      tipo: type,
      categoria_id: category.id,
      categoria_nome: category.nome,
      data_movimentacao: String(formData.get('data')),
    }

    try {
      if (navigator.onLine) {
        try {
          const response = await criarMovimentacao({
            descricao: movement.descricao,
            valor_centavos: movement.valor_centavos,
            tipo: movement.tipo,
            categoria_id: movement.categoria_id,
            data_movimentacao: movement.data_movimentacao,
            uuid_local: movement.uuid_local,
          })
          setTransactions((current) => [
            {
              ...toPendingTransaction(movement),
              id: String(response.movimentacao?.id ?? response.id ?? movement.uuid_local),
              pending: false,
            },
            ...current,
          ])
          setFeedback('')
        } catch (error) {
          if (!isNetworkError(error)) throw error
          await savePendingMovement(movement)
          setTransactions((current) => [toPendingTransaction(movement), ...current])
          setFeedback('Salvo offline. O lançamento será sincronizado quando a conexão voltar.')
        }
      } else {
        await savePendingMovement(movement)
        setTransactions((current) => [toPendingTransaction(movement), ...current])
        setFeedback('Salvo offline. O lançamento será sincronizado quando a conexão voltar.')
      }
      form.reset()
      setType('despesa')
    } catch (error) {
      setFeedback(
        error instanceof Error
          ? error.message
          : 'Não foi possível salvar o lançamento.',
      )
    }
  }

  return (
    <div className="finance-app">
      <Header
        month={month}
        onMonthChange={setMonth}
        onSignOut={handleSignOut}
      />

      <main className="dashboard">
        {feedback && <p className="app-feedback" role="status">{feedback}</p>}
        <section className="summary-grid" aria-label="Resumo do período">
          <Saldo value={formatCentavos(balance)} />
          <Receita value={formatCentavos(income)} />
          <Despesa value={formatCentavos(expenses)} />
        </section>

        <section className="content-grid">
          <NovoLancamento
            categories={categories.filter((category) => category.tipo === type)}
            type={type}
            onTypeChange={setType}
            onSubmit={addTransaction}
          />

          <DistribuicaoDespesas
            expensesByCategory={expensesByCategory}
            totalExpenses={expenses}
            formatCurrency={formatCentavos}
          />
        </section>

        <HistoricoLancamentos
          transactions={monthTransactions}
          formatCurrency={formatCentavos}
        />
      </main>
      <Footer />
    </div>
  )
}

export default App
