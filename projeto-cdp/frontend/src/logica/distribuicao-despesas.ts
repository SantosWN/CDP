import type { Transaction } from './transacoes'

export type ExpenseCategory = {
  category: string
  amount: number
}

export function calculateExpensesByCategory(
  transactions: Transaction[],
  categories: string[],
): ExpenseCategory[] {
  return categories
    .map((category) => ({
      category,
      amount: transactions
        .filter((transaction) => transaction.type === 'despesa' && transaction.category === category)
        .reduce((total, transaction) => total + transaction.amountCentavos, 0),
    }))
    .filter((item) => item.amount > 0)
}
