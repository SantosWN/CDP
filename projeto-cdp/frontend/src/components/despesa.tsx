import './summary-card.css'
import './despesa.css'

type DespesaProps = {
  value: string
}

function Despesa({ value }: DespesaProps) {
  return (
    <article className="summary-card">
      <div>
        <p className="eyebrow">Despesa</p>
        <p className="summary-value negative">{value}</p>
      </div>
      <span className="summary-icon expense-icon" aria-hidden="true">↓</span>
    </article>
  )
}

export default Despesa
