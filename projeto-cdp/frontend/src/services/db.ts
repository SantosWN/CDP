// Gerenciador de Banco de Dados Local IndexedDB para Operação Offline (RNF05 / ADR-006)
const DB_NAME = 'cdp_offline_db'
const DB_VERSION = 1

export interface OfflinePendingTransaction {
  uuid_local: string
  descricao: string
  valor_centavos: number
  tipo: 'receita' | 'despesa'
  data_movimentacao: string
  categoria_id?: number
  categoria_nome: string
  criado_em: string
}

export function openIndexedDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION)

    request.onupgradeneeded = (event) => {
      const db = (event.target as IDBOpenDBRequest).result
      
      // Store de transações pendentes de sincronização
      if (!db.objectStoreNames.contains('pending_transactions')) {
        db.createObjectStore('pending_transactions', { keyPath: 'uuid_local' })
      }

      // Store de cache de transações sincronizadas (para visualização offline)
      if (!db.objectStoreNames.contains('cached_transactions')) {
        db.createObjectStore('cached_transactions', { keyPath: 'id' })
      }
    }

    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
  })
}

export async function savePendingTransactionOffline(tx: OfflinePendingTransaction): Promise<void> {
  const db = await openIndexedDB()
  return new Promise((resolve, reject) => {
    const transaction = db.transaction('pending_transactions', 'readwrite')
    const store = transaction.objectStore('pending_transactions')
    const request = store.put(tx)

    request.onsuccess = () => resolve()
    request.onerror = () => reject(request.error)
  })
}

export async function getPendingTransactionsOffline(): Promise<OfflinePendingTransaction[]> {
  const db = await openIndexedDB()
  return new Promise((resolve, reject) => {
    const transaction = db.transaction('pending_transactions', 'readonly')
    const store = transaction.objectStore('pending_transactions')
    const request = store.getAll()

    request.onsuccess = () => resolve(request.result as OfflinePendingTransaction[])
    request.onerror = () => reject(request.error)
  })
}

export async function removePendingTransactionOffline(uuid_local: string): Promise<void> {
  const db = await openIndexedDB()
  return new Promise((resolve, reject) => {
    const transaction = db.transaction('pending_transactions', 'readwrite')
    const store = transaction.objectStore('pending_transactions')
    const request = store.delete(uuid_local)

    request.onsuccess = () => resolve()
    request.onerror = () => reject(request.error)
  })
}

export async function clearPendingTransactionsOffline(): Promise<void> {
  const db = await openIndexedDB()
  return new Promise((resolve, reject) => {
    const transaction = db.transaction('pending_transactions', 'readwrite')
    const store = transaction.objectStore('pending_transactions')
    const request = store.clear()

    request.onsuccess = () => resolve()
    request.onerror = () => reject(request.error)
  })
}

export async function setCachedTransactionsOffline(transactions: any[]): Promise<void> {
  const db = await openIndexedDB()
  return new Promise((resolve, reject) => {
    const transaction = db.transaction('cached_transactions', 'readwrite')
    const store = transaction.objectStore('cached_transactions')
    store.clear()
    transactions.forEach((tx) => store.put(tx))

    transaction.oncomplete = () => resolve()
    transaction.onerror = () => reject(transaction.error)
  })
}

export async function getCachedTransactionsOffline(): Promise<any[]> {
  const db = await openIndexedDB()
  return new Promise((resolve, reject) => {
    const transaction = db.transaction('cached_transactions', 'readonly')
    const store = transaction.objectStore('cached_transactions')
    const request = store.getAll()

    request.onsuccess = () => resolve(request.result || [])
    request.onerror = () => reject(request.error)
  })
}
