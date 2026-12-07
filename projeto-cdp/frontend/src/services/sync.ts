import { apiFetch } from './api'
import {
  getPendingTransactionsOffline,
  removePendingTransactionOffline,
} from './db'

export type SyncResult = {
  syncedCount: number
  failedCount: number
}

export const syncRepository = {
  // Sincroniza a fila do IndexedDB com a API (/api/sync)
  async syncPendingTransactions(): Promise<SyncResult> {
    const pending = await getPendingTransactionsOffline()
    if (pending.length === 0) {
      return { syncedCount: 0, failedCount: 0 }
    }

    try {
      const response = await apiFetch<{
        processados: number
        detalhes: Array<{ status: string; uuid_local: string }>
      }>('/sync', {
        method: 'POST',
        body: JSON.stringify({ movimentacoes: pending }),
      })

      // Limpa os itens processados com sucesso do IndexedDB
      for (const item of pending) {
        await removePendingTransactionOffline(item.uuid_local)
      }

      window.dispatchEvent(new CustomEvent('cdp:synced', { detail: { count: response.processados } }))

      return {
        syncedCount: response.processados,
        failedCount: 0,
      }
    } catch (error) {
      console.warn('[CDP Offline] Falha ao sincronizar com servidor:', error)
      return {
        syncedCount: 0,
        failedCount: pending.length,
      }
    }
  },

  // Configura ouvinte automático de reconexão de rede
  setupAutoSync(onSyncComplete?: (count: number) => void): () => void {
    const handleOnline = async () => {
      console.log('[CDP] Conexão reestabelecida! Sincronizando dados pendentes...')
      const result = await syncRepository.syncPendingTransactions()
      if (result.syncedCount > 0 && onSyncComplete) {
        onSyncComplete(result.syncedCount)
      }
    }

    window.addEventListener('online', handleOnline)

    // Tenta sincronizar imediatamente na inicialização se estiver online
    if (navigator.onLine) {
      syncRepository.syncPendingTransactions().then((res) => {
        if (res.syncedCount > 0 && onSyncComplete) {
          onSyncComplete(res.syncedCount)
        }
      })
    }

    return () => {
      window.removeEventListener('online', handleOnline)
    }
  },
}
