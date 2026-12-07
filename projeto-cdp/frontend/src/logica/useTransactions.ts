import { useState, useEffect, useCallback } from 'react'
import type { Transaction } from './transacoes'
import { calculateTransactionTotals } from './transacoes'
import { calculateBalance } from './saldo'
import { calculateExpensesByCategory, type ExpenseCategory } from './distribuicao-despesas'
import { transactionRepository, type CreateTransactionInput } from '../services/transactions'
import { syncRepository } from '../services/sync'
import { categoryRepository, type Category } from '../services/categories'

export function useTransactions(selectedMonth?: string) {
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)
  const [syncing, setSyncing] = useState(false)
  const [isOffline, setIsOffline] = useState(!navigator.onLine)

  const loadData = useCallback(async () => {
    setLoading(true)
    try {
      const [txList, catList] = await Promise.all([
        transactionRepository.getTransactions(selectedMonth),
        categoryRepository.getCategories(),
      ])
      setTransactions(txList)
      setCategories(catList)
    } catch (err) {
      console.error('Erro ao carregar dados:', err)
    } finally {
      setLoading(false)
    }
  }, [selectedMonth])

  useEffect(() => {
    loadData()

    // Configura sincronização automática ao reconectar
    const cleanupSync = syncRepository.setupAutoSync(() => {
      loadData()
    })

    const handleOnline = () => setIsOffline(false)
    const handleOffline = () => setIsOffline(true)

    window.addEventListener('online', handleOnline)
    window.addEventListener('offline', handleOffline)

    return () => {
      cleanupSync()
      window.removeEventListener('online', handleOnline)
      window.removeEventListener('offline', handleOffline)
    }
  }, [loadData])

  async function addTransaction(input: CreateTransactionInput) {
    const newTx = await transactionRepository.addTransaction(input)
    setTransactions((prev) => [newTx, ...prev])
    return newTx
  }

  async function deleteTransaction(id: string) {
    await transactionRepository.deleteTransaction(id)
    setTransactions((prev) => prev.filter((t) => t.id !== id))
  }

  async function handleManualSync() {
    setSyncing(true)
    await syncRepository.syncPendingTransactions()
    await loadData()
    setSyncing(false)
  }

  // Cálculos dinâmicos
  const totals = calculateTransactionTotals(transactions)
  const balance = calculateBalance(totals.income, totals.expenses)
  
  const categoryNames = categories.filter((c) => c.tipo === 'despesa').map((c) => c.nome)
  const expensesByCategory: ExpenseCategory[] = calculateExpensesByCategory(
    transactions,
    categoryNames.length > 0 ? categoryNames : ['Alimentação', 'Transporte', 'Moradia', 'Saúde', 'Lazer', 'Outros']
  )

  return {
    transactions,
    categories,
    totals,
    balance,
    expensesByCategory,
    loading,
    syncing,
    isOffline,
    addTransaction,
    deleteTransaction,
    handleManualSync,
    reload: loadData,
  }
}
