### ADR-006 — Armazenamento Offline no Cliente via IndexedDB

* **Status:** Aceito
* **Data:** 04/12/2026
* **Componentes Afetados:** Camada de serviço de dados no frontend, biblioteca de abstração IndexedDB.

#### 1. Contexto
O `LocalStorage` do navegador possui limitações severas de capacidade (geralmente 5MB), é síncrono (podendo travar a interface) e aceita apenas strings simples, sendo inadequado para armazenar filas estruturadas de lançamentos financeiros offline.

#### 2. Decisão
Utilizar a API nativa **IndexedDB** do navegador para persistência de dados local no cliente:
* Armazenamento de objetos estruturados de movimentações financeiras pendentes.
* Operações assíncronas baseadas em transações NoSQL que não bloqueiam a renderização da interface React.
* Criação de uma *Store* dedicada (`movimentacoes_pendentes`) para gerenciar a fila offline.

#### 3. Consequências
* **Positivas:**
  * Capacidade de armazenamento substancialmente maior (dezenas de megabytes).
  * Operações assíncronas de leitura e escrita sem impacto no desempenho visual da aplicação.
* **Trade-offs / Cuidados:**
  * API nativa do IndexedDB é baseada em eventos; recomenda-se abstração limpa em utilitários JavaScript.

---