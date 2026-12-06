# CDP (Controle De Despesas) — Guia do Backend Híbrido & Deploy no Render

## 📌 Visão Geral da Arquitetura do Backend

O backend do **CDP (Controle De Despesas)** foi desenvolvido em **Node.js com Express.js**, projetado para suportar uma **arquitetura híbrida (Online-First com Fallback Offline Local)**:

1. **Abstração Híbrida de Banco de Dados (`config/database.js`):**
   - **Desenvolvimento Local / Offline:** Utiliza **SQLite 3** (`cdp_local.db`), permitindo codificar, testar e executar a API sem necessidade de conexão constante com a internet.
   - **Produção (Nuvem / Render):** Utiliza **MySQL 8.0** (`mysql2/promise`) com pool de conexões otimizado para o plano gratuito do Render.
2. **Segurança e Isolamento (`RNF01`):**
   - Criptografia de senhas via **`bcryptjs`** (salt de 10 rodadas).
   - Sessões autenticadas via **JSON Web Tokens (JWT)** com validade de 7 dias.
   - Middleware **`authMiddleware.js`** que valida tokens e restringe todas as consultas pelo ID do usuário autenticado.
3. **Integridade Financeira (`RNF08` / `ADR-009`):**
   - Todos os valores numéricos de movimentações são calculados e armazenados na coluna **`valor_centavos`** (número inteiro). Exemplo: R$ 15,30 é salvo como `1530`, eliminando imprecisões de ponto flutuante.
4. **Sincronização Batch Offline & Idempotência (`RNF05` / `ADR-007`):**
   - Rota dedicada **`POST /api/sync`** que recebe a fila de movimentações salvas no **IndexedDB** do navegador.
   - Utiliza a chave **`uuid_local`** (UUID v4) para garantir que movimentações sincronizadas repetidamente não sejam duplicadas no banco de dados da nuvem.

---

## 📁 Estrutura do Código no Repositório (`projeto-cdp/backend`)

- `server.js` — Ponto de entrada do servidor Express.
- `config/database.js` — Conexão híbrida (SQLite local / MySQL Render).
- `controllers/authController.js` — Autenticação, Registro e Perfil.
- `controllers/movimentacaoController.js` — Lançamentos financeiros e Resumo em centavos.
- `controllers/syncController.js` — Sincronização batch do IndexedDB para a nuvem.
- `controllers/categoriaController.js` — Gerenciamento de categorias.
- `middlewares/authMiddleware.js` — Validação de token JWT.
- `routes/` — Rotas REST da aplicação.
- `scripts/initDb.js` — Script de inicialização das tabelas.
- `package.json` — Dependências do projeto.

---

## 🛠️ Como Executar o Backend Localmente no VS Code

1. Instalar as dependências:
   `npm install`
2. Configurar as variáveis no arquivo `.env` (usando `DB_DRIVER=sqlite`).
3. Inicializar as tabelas do banco local:
   `npm run init-db`
4. Iniciar o servidor de desenvolvimento:
   `npm run dev` (rodando em `http://localhost:5000`).

---