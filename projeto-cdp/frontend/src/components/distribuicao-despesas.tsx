import type { ExpenseCategory } from '../logica/distribuicao-despesas'
import './distribuicao-despesas.css'

type DistribuicaoDespesasProps = {
  expensesByCategory: ExpenseCategory[]
  totalExpenses: number
  formatCurrency: (amount: number) => string
}

function DistribuicaoDespesas({
  expensesByCategory,
  totalExpenses,
  formatCurrency,
}: DistribuicaoDespesasProps) {
  return (
    <article className="panel category-panel">
      <div className="panel-heading">
        <h2>Distribuição de despesas</h2>
        <span>Por categoria no mês</span>
      </div>
      {expensesByCategory.length === 0 ? (
        <p className="empty-state">Nenhuma despesa lançada neste período.</p>
      ) : (
        <ul className="category-list">
          {expensesByCategory.map((item) => (
            <li className="category-item" key={item.category}>
              <div className="category-label">
                <span>{item.category}</span>
                <strong>{formatCurrency(item.amount)}</strong>
              </div>
              <div className="category-track">
                <span style={{ width: `${(item.amount / totalExpenses) * 100}%` }} />
              </div>
            </li>
          ))}
        </ul>
      )}
    </article>
  )
}

export default DistribuicaoDespesas
