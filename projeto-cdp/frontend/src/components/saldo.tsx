import './summary-card.css'
import './saldo.css'

type SaldoProps = {
  value: string
}

function Saldo({ value }: SaldoProps) {
  return (
    <article className="summary-card">
      <div>
        <p className="eyebrow">Saldo</p>
        <p className="summary-value balance-value">{value}</p>
      </div>
      <span className="summary-icon balance-icon" aria-hidden="true">↔</span>
    </article>
  )
}

export default Saldo
