import './historico-lancamentos.css'
import type { Transaction } from '../logica/transacoes'

type HistoricoLancamentosProps = {
  transactions: Transaction[]
  formatCurrency: (amount: number) => string
}

function HistoricoLancamentos({
  transactions,
  formatCurrency,
}: HistoricoLancamentosProps) {
  return (
    <section className="panel history-panel">
      <div className="history-heading">
        <h2>Histórico de lançamentos</h2>
      </div>
      {transactions.length === 0 ? (
        <p className="empty-state">Nenhum lançamento neste período.</p>
      ) : (
        <ul className="transaction-list">
          {transactions.map((transaction) => (
            <li className="transaction-row" key={transaction.id}>
              <div className="transaction-description">
                <strong>{transaction.description}</strong>
                <span>
                  {transaction.category} · {transaction.date}
                  {transaction.pending ? ' · aguardando sincronização' : ''}
                </span>
              </div>
              <strong className={transaction.type === 'receita' ? 'positive' : 'negative'}>
                {transaction.type === 'receita' ? '+' : '-'}{formatCurrency(transaction.amountCentavos)}
              </strong>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default HistoricoLancamentos
