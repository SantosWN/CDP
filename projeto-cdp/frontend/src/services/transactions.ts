import { apiFetch } from './api'
import type { Transaction } from '../logica/transacoes'
import {
  savePendingTransactionOffline,
  getPendingTransactionsOffline,
  setCachedTransactionsOffline,
  getCachedTransactionsOffline,
} from './db'

export type CreateTransactionInput = {
  description: string
  amountCentavos: number
  date: string
  category: string
  type: 'receita' | 'despesa'
  categoria_id?: number
}

// Mapeador de modelo do Backend -> Frontend
function mapBackendToFrontend(item: any): Transaction {
  return {
    id: String(item.id || item.uuid_local),
    description: item.descricao,
    amountCentavos: item.valor_centavos,
    date: item.data_movimentacao,
    category: item.categoria_nome || item.categoria || 'Geral',
    type: item.tipo,
    pending: item.status_sincronizacao === 'pendente' || Boolean(item.pending),
  }
}

export const transactionRepository = {
  // Busca lista de transações com suporte a filtro de mês
  async getTransactions(month?: string): Promise<Transaction[]> {
    try {
      const endpoint = month ? `/movimentacoes?mes=${month}` : '/movimentacoes'
      const response = await apiFetch<{ movimentacoes: any[] }>(endpoint)
      
      const onlineTransactions = response.movimentacoes.map(mapBackendToFrontend)
      
      // Salva no IndexedDB para uso offline futuro
      await setCachedTransactionsOffline(onlineTransactions)

      // Busca e mescla transações criadas offline e pendentes de envio
      const pendingOffline = await getPendingTransactionsOffline()
      const pendingMapped: Transaction[] = pendingOffline.map((item) => ({
        id: item.uuid_local,
        description: item.descricao,
        amountCentavos: item.valor_centavos,
        date: item.data_movimentacao,
        category: item.categoria_nome,
        type: item.tipo,
        pending: true,
      }))

      // Evita duplicatas se já foram sincronizadas
      const pendingFiltered = pendingMapped.filter(
        (p) => !onlineTransactions.some((o) => o.id === p.id)
      )

      return [...pendingFiltered, ...onlineTransactions]
    } catch {
      // MODO OFFLINE: Lê cache e pendências do IndexedDB
      const cached = await getCachedTransactionsOffline()
      const cachedMapped = cached.map(mapBackendToFrontend)

      const pendingOffline = await getPendingTransactionsOffline()
      const pendingMapped: Transaction[] = pendingOffline.map((item) => ({
        id: item.uuid_local,
        description: item.descricao,
        amountCentavos: item.valor_centavos,
        date: item.data_movimentacao,
        category: item.categoria_nome,
        type: item.tipo,
        pending: true,
      }))

      const combined = [...pendingMapped, ...cachedMapped]
      return month
        ? combined.filter((t) => t.date.startsWith(month))
        : combined
    }
  },

  // Adiciona transação (Online com Fallback para IndexedDB se offline)
  async addTransaction(input: CreateTransactionInput): Promise<Transaction> {
    const uuid_local = crypto.randomUUID()

    const payload = {
      descricao: input.description,
      valor_centavos: input.amountCentavos,
      tipo: input.type,
      data_movimentacao: input.date,
      categoria_id: input.categoria_id || 1,
      uuid_local,
    }

    try {
      // Tenta enviar para a API (Render / Local)
      const response = await apiFetch<{ movimentacao: any }>('/movimentacoes', {
        method: 'POST',
        body: JSON.stringify(payload),
      })

      return mapBackendToFrontend({
        ...response.movimentacao,
        categoria_nome: input.category,
      })
    } catch {
      // FALLBACK OFFLINE: Salva no IndexedDB
      const offlineItem = {
        uuid_local,
        descricao: input.description,
        valor_centavos: input.amountCentavos,
        tipo: input.type,
        data_movimentacao: input.date,
        categoria_id: input.categoria_id || 1,
        categoria_nome: input.category,
        criado_em: new Date().toISOString(),
      }

      await savePendingTransactionOffline(offlineItem)

      return {
        id: uuid_local,
        description: input.description,
        amountCentavos: input.amountCentavos,
        date: input.date,
        category: input.category,
        type: input.type,
        pending: true,
      }
    }
  },

  // Exclui transação
  async deleteTransaction(id: string): Promise<void> {
    try {
      await apiFetch(`/movimentacoes/${id}`, { method: 'DELETE' })
    } catch {
      // Se for item pendente do IndexedDB ou offline
      console.warn('Exclusão agendada ou offline para id:', id)
    }
  },
}
