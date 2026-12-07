import { apiFetch } from './api'

export type Category = {
  id: number
  nome: string
  tipo: 'receita' | 'despesa'
  icone: string
  cor: string
}

export const categoryRepository = {
  async getCategories(): Promise<Category[]> {
    try {
      const response = await apiFetch<{ categorias: Category[] }>('/categorias')
      localStorage.setItem('cdp_cached_categories', JSON.stringify(response.categorias))
      return response.categorias
    } catch {
      const cached = localStorage.getItem('cdp_cached_categories')
      if (cached) {
        return JSON.parse(cached)
      }
      // Categorias fallback padrão caso nunca tenha sincronizado
      return [
        { id: 1, nome: 'Alimentação', tipo: 'despesa', icone: 'utensils', cor: '#e74c3c' },
        { id: 2, nome: 'Transporte', tipo: 'despesa', icone: 'car', cor: '#3498db' },
        { id: 3, nome: 'Moradia', tipo: 'despesa', icone: 'home', cor: '#f39c12' },
        { id: 4, nome: 'Saúde', tipo: 'despesa', icone: 'heartbeat', cor: '#2ecc71' },
        { id: 5, nome: 'Lazer', tipo: 'despesa', icone: 'gamepad', cor: '#9b59b6' },
        { id: 6, nome: 'Salário', tipo: 'receita', icone: 'money-bill-wave', cor: '#2ecc71' },
        { id: 7, nome: 'Investimentos', tipo: 'receita', icone: 'chart-line', cor: '#3498db' },
        { id: 8, nome: 'Outros', tipo: 'receita', icone: 'plus-circle', cor: '#95a5a6' },
      ]
    }
  },
}
