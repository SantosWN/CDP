import * as apiModule from './api'
import type { PendingMovement } from './offlineDb'

type ApiRequest = <T>(endpoint: string, options?: RequestInit) => Promise<T>

function apiRequest<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const module = apiModule as unknown as {
    apiRequest?: ApiRequest
    default?: ApiRequest
  }
  const request = module.apiRequest ?? module.default

  if (!request) {
    throw new Error('O módulo api não exporta uma função de requisição')
  }

  return request<T>(endpoint, options)
}

export type Category = {
  id: number
  nome: string
  tipo: 'receita' | 'despesa'
  icone: string
  cor: string
}

export type Movement = {
  id: number | string
  uuid_local?: string | null
  descricao: string
  valor_centavos: number | string
  tipo: 'receita' | 'despesa'
  categoria_id: number
  categoria_nome: string
  data_movimentacao: string
}

export type MovementInput = Pick<
  PendingMovement,
  'descricao' | 'valor_centavos' | 'tipo' | 'categoria_id' | 'data_movimentacao'
>

export async function listarMovimentacoes(): Promise<Movement[]> {
  // Busca os lançamentos da conta que está conectada.
  const response = await apiRequest<{ movimentacoes: Movement[] }>('/movimentacoes')
  return response.movimentacoes
}

export async function criarMovimentacao(
  data: MovementInput & { uuid_local?: string },
): Promise<{ movimentacao?: Movement; id?: number | string; uuid_local?: string }> {
  // Envia o valor em centavos para evitar diferenças de arredondamento.
  return apiRequest('/movimentacoes', {
    method: 'POST',
    body: JSON.stringify(data),
  })
}

export async function deletarMovimentacao(id: number | string): Promise<void> {
  // O backend confere se este lançamento pertence à conta conectada.
  await apiRequest(`/movimentacoes/${encodeURIComponent(id)}`, { method: 'DELETE' })
}

export async function listarCategorias(): Promise<Category[]> {
  // Carrega as categorias disponíveis para preencher o formulário.
  const response = await apiRequest<{ categorias: Category[] }>('/categorias')
  return response.categorias
}

export async function sincronizarMovimentacoes(
  pending: PendingMovement[],
): Promise<{ detalhes: Array<{ uuid_local: string; status: string }> }> {
  // Manda ao backend a fila offline, identificada para não repetir lançamentos.
  return apiRequest('/sync', {
    method: 'POST',
    body: JSON.stringify({
      itens: pending.map((movement) => ({
        uuid_local: movement.uuid_local,
        descricao: movement.descricao,
        valor_centavos: movement.valor_centavos,
        tipo: movement.tipo,
        categoria_id: movement.categoria_id,
        data_movimentacao: movement.data_movimentacao,
      })),
    }),
  })
}
