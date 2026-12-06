### ADR-004 — Escolha da API REST Backend (Node.js 24 LTS + Express)

* **Status:** Aceito
* **Data:** 03/12/2026
* **Componentes Afetados:** `backend/src/`, controladores, rotas e middlewares REST.

#### 1. Contexto
O servidor necessita processar requisições HTTP de forma assíncrona, aplicar regras de negócio, realizar autenticação de usuários e comunicar-se com o banco de dados relacional com baixos tempos de latência.

#### 2. Decisão
Adotar o ambiente de execução **Node.js (versão 24 LTS)** com o framework **Express.js** para a construção da API REST:
* Roteamento minimalista desacoplado em middlewares.
* Padrão de arquitetura em camadas (`/routes`, `/controllers`, `/services`, `/database`).
* Utilização de JSON como padrão exclusivo de troca de dados nas requisições e respostas HTTP.

#### 3. Consequências
* **Positivas:**
  * Mesma linguagem (JavaScript/TypeScript) utilizada tanto no frontend quanto no backend, facilitando a manutenção pela equipe.
  * Execução orientada a eventos e I/O não bloqueante, ideal para APIs REST leves.
  * Tempo de resposta da API mantido em menos de 2 segundos.
* **Trade-offs / Cuidados:**
  * Processamentos matemáticos pesados e síncronos devem ser evitados no loop de eventos principal (não aplicável ao escopo de CRUD do CDP).

---