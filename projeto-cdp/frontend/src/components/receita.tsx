import './summary-card.css'
import './receita.css'

type ReceitaProps = {
  value: string
}

function Receita({ value }: ReceitaProps) {
  return (
    <article className="summary-card">
      <div>
        <p className="eyebrow">Receita</p>
        <p className="summary-value positive">{value}</p>
      </div>
      <span className="summary-icon income-icon" aria-hidden="true">↑</span>
    </article>
  )
}

export default Receita
