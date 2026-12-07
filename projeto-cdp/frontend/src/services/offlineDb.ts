import type { Category } from './movimentacoes'

export type PendingMovement = {
  uuid_local: string
  owner_id: string
  descricao: string
  valor_centavos: number
  tipo: 'receita' | 'despesa'
  categoria_id: number
  categoria_nome: string
  data_movimentacao: string
}

const DATABASE_NAME = 'cdp-offline'
const DATABASE_VERSION = 2

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DATABASE_NAME, DATABASE_VERSION)
    request.onupgradeneeded = (event) => {
      const database = request.result
      if (!database.objectStoreNames.contains('pending')) {
        database.createObjectStore('pending', { keyPath: 'uuid_local' })
      }
      if (event.oldVersion < 2) {
        if (database.objectStoreNames.contains('categories')) {
          database.deleteObjectStore('categories')
        }
        database.createObjectStore('categories', { keyPath: ['owner_id', 'id'] })
      }
    }
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error ?? new Error('Não foi possível abrir o IndexedDB.'))
  })
}

function requestFromStore<T>(
  storeName: 'pending' | 'categories',
  mode: IDBTransactionMode,
  run: (store: IDBObjectStore) => IDBRequest<T>,
): Promise<T> {
  return openDatabase().then((database) => new Promise<T>((resolve, reject) => {
    const transaction = database.transaction(storeName, mode)
    const request = run(transaction.objectStore(storeName))
    request.onerror = () => reject(request.error ?? new Error('Falha ao acessar o IndexedDB.'))
    transaction.oncomplete = () => {
      resolve(request.result)
      database.close()
    }
    transaction.onerror = () => {
      reject(transaction.error ?? new Error('Falha na transação do IndexedDB.'))
      database.close()
    }
    transaction.onabort = () => {
      reject(transaction.error ?? new Error('A transação do IndexedDB foi cancelada.'))
      database.close()
    }
  }))
}

export function savePendingMovement(movement: PendingMovement): Promise<IDBValidKey> {
  return requestFromStore('pending', 'readwrite', (store) => store.put(movement))
}

export async function listPendingMovements(ownerId: string): Promise<PendingMovement[]> {
  const pending = await requestFromStore<PendingMovement[]>(
    'pending',
    'readonly',
    (store) => store.getAll(),
  )
  return pending.filter((movement) => movement.owner_id === ownerId)
}

export function removePendingMovement(uuid: string): Promise<undefined> {
  return requestFromStore('pending', 'readwrite', (store) => store.delete(uuid))
}

export function saveCachedCategories(
  ownerId: string,
  categories: Category[],
): Promise<IDBValidKey[]> {
  return openDatabase().then((database) => new Promise<IDBValidKey[]>((resolve, reject) => {
    const transaction = database.transaction('categories', 'readwrite')
    const store = transaction.objectStore('categories')
    const keys = categories.map((category) => store.put({ ...category, owner_id: ownerId }))
    transaction.oncomplete = () => {
      resolve(keys.map((request) => request.result))
      database.close()
    }
    transaction.onerror = () => {
      reject(transaction.error ?? new Error('Falha ao salvar categorias offline.'))
      database.close()
    }
    transaction.onabort = () => {
      reject(transaction.error ?? new Error('O salvamento das categorias foi cancelado.'))
      database.close()
    }
  }))
}

export async function listCachedCategories(ownerId: string): Promise<Category[]> {
  const cached = await requestFromStore<Array<Category & { owner_id: string }>>(
    'categories',
    'readonly',
    (store) => store.getAll(),
  )
  return cached
    .filter((category) => category.owner_id === ownerId)
    .map((category) => ({
      id: category.id,
      nome: category.nome,
      tipo: category.tipo,
      icone: category.icone,
      cor: category.cor,
    }))
}
