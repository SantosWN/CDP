import type { FormEventHandler } from 'react'
import type { TransactionType } from '../logica/transacoes'
import type { Category } from '../services/movimentacoes'
import './novo-lancamento.css'

type NovoLancamentoProps = {
  categories: Category[]
  type: TransactionType
  onTypeChange: (type: TransactionType) => void
  onSubmit: FormEventHandler<HTMLFormElement>
}

const today = () => {
  const now = new Date()
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`
}

function NovoLancamento({
  categories,
  type,
  onTypeChange,
  onSubmit,
}: NovoLancamentoProps) {
  return (
    <article className="panel">
      <h1>Novo lançamento</h1>
      <form className="transaction-form" onSubmit={onSubmit}>
        <fieldset className="type-options">
          <legend className="visually-hidden">Tipo de lançamento</legend>
          <label className={type === 'despesa' ? 'type-option selected expense-selected' : 'type-option'}>
            <input
              type="radio"
              name="tipo"
              value="despesa"
              checked={type === 'despesa'}
              onChange={() => onTypeChange('despesa')}
            />
            Despesa
          </label>
          <label className={type === 'receita' ? 'type-option selected income-selected' : 'type-option'}>
            <input
              type="radio"
              name="tipo"
              value="receita"
              checked={type === 'receita'}
              onChange={() => onTypeChange('receita')}
            />
            Receita
          </label>
        </fieldset>

        <label className="field">
          <span>Descrição</span>
          <input name="descricao" type="text" required placeholder="Ex.: Supermercado, salário..." />
        </label>

        <div className="field-row">
          <label className="field">
            <span>Valor (R$)</span>
            <input name="valor" type="number" step="0.01" min="0.01" required placeholder="0,00" />
          </label>
          <label className="field">
            <span>Data</span>
            <input name="data" type="date" defaultValue={today()} required />
          </label>
        </div>

        <label className="field">
          <span>Categoria</span>
          <select name="categoria" defaultValue="" required>
            <option value="" disabled>Selecione a categoria</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>{category.nome}</option>
            ))}
          </select>
        </label>

        <button className="submit-button" type="submit">Adicionar lançamento</button>
      </form>
    </article>
  )
}

export default NovoLancamento
