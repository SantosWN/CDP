### ADR-007 — Garantia de Idempotência e Sincronização via UUIDs

* **Status:** Aceito
* **Data:** 04/12/2026
* **Componentes Afetados:** IndexedDB local, controlador de sincronização no frontend e endpoint de importação no backend Express.

#### 1. Contexto
Quando o dispositivo se reconecta à internet após registrar movimentações offline, a fila de pendências é transmitida para a API online. Se a conexão cair no meio do envio ou o usuário clicar repetidamente em sincronizar, os mesmos lançamentos poderiam ser inseridos em duplicidade no MySQL, corrompendo o saldo.

#### 2. Decisão
Implementar controle de idempotência baseado em **UUIDs (Universally Unique Identifiers)**:
1. Cada movimentação criada no modo offline recebe um `uuid` único gerado no cliente v4.
2. Ao realizar a sincronização, o payload enviado ao backend contém o `uuid` de cada lançamento.
3. O backend verifica se o `uuid` já existe na base de dados antes de executar o `INSERT`. Caso já exista, a inserção é ignorada e confirmada como sucesso.

#### 3. Consequências
* **Positivas:**
  * Garantia de 100% de integridade nos saldos financeiros, mesmo em reconexões instáveis.
  * Idempotência total nas operações de sincronização.
* **Trade-offs / Cuidados:**
  * Inclusão de coluna de índice `uuid` na tabela de movimentações no MySQL/SQLite.

---