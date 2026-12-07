export type TransactionType = 'receita' | 'despesa'

export type Transaction = {
  id: string
  description: string
  amountCentavos: number
  date: string
  category: string
  type: TransactionType
  pending?: boolean
}

export function filterTransactionsByMonth(transactions: Transaction[], month: string) {
  return transactions.filter((transaction) => transaction.date.startsWith(month))
}

export function calculateTransactionTotals(transactions: Transaction[]) {
  return transactions.reduce(
    (totals, transaction) => {
      if (transaction.type === 'receita') {
        totals.income += transaction.amountCentavos
      } else {
        totals.expenses += transaction.amountCentavos
      }

      return totals
    },
    { income: 0, expenses: 0 },
  )
}
