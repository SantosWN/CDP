### ADR-001 — Arquitetura Híbrida Online-First com Fallback Offline Local

* **Status:** Aceito
* **Data:** 03/12/2026
* **Componentes Afetados:** Frontend React, Service Worker, IndexedDB, API REST Express.

#### 1. Contexto
Os usuários do CDP necessitam registrar receitas e despesas instantaneamente no momento em que ocorrem. No entanto, oscilações de conexão mobile (3G/4G/5G) ou momentos sem sinal de internet impedem requisições diretas a APIs hospedadas na nuvem. Da mesma forma, durante o desenvolvimento local da aplicação, a necessidade de manter conexões online constantes gera desconforto e atrito de desenvolvimento.

#### 2. Decisão
Adotar uma **Arquitetura Híbrida Cliente-Servidor Online-First com Fallback Offline Local**:
1. A aplicação cliente (React) tenta prioritariamente comunicar-se via requisições HTTPS com a API REST hospedada na nuvem (Render).
2. Na falha de conexão, ausência de sinal ou durante desenvolvimento local offline, o cliente redireciona a persistência de forma transparente para o armazenamento local (**IndexedDB** no navegador / suporte local a **SQLite**).
3. Ao restabelecer a conectividade, o sistema envia a fila de pendências para a API online automaticamente.

#### 3. Consequências
* **Positivas:**
  * Alta resiliência e disponibilidade: o usuário nunca é impedido de realizar lançamentos financeiros.
  * Experiência de uso fluida sem telas de erro de rede.
  * Flexibilidade para desenvolvimento e testes locais sem necessidade de estar conectado a serviços online.
* **Trade-offs / Cuidados:**
  * Necessidade de gerenciar estado de conectividade (`navigator.onLine` e interceptadores de requisição).
  * Exigência de lógica de sincronização para tratar eventuais falhas de envio.

---