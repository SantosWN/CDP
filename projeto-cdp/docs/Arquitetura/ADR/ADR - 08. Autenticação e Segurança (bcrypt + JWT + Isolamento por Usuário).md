### ADR-008 — Autenticação e Segurança (bcrypt + JWT + Isolamento por Usuário)

* **Status:** Aceito
* **Data:** 04/12/2026
* **Componentes Afetados:** Middleware de autenticação, controlador de usuários, modelo de banco.

#### 1. Contexto
Credenciais de usuários não podem ser expostas ou salvas em texto puro. Além disso, dados financeiros pessoais exigem isolamento rigoroso entre contas.

#### 2. Decisão
Adotar os seguintes padrões de segurança da informação:
* **Hash de Senha:** Utilização do algoritmo `bcrypt` com fator de custo (*salt rounds*) mínimo de 10 antes da gravação no banco de dados.
* **Tokens de Sessão:** Autenticação stateless via `JWT` (JSON Web Token), assinado com chave secreta armazenada em variável de ambiente.
* **Isolamento por Usuário:** Todo endpoint da API extrai o `usuario_id` do token JWT validado e injeta como cláusula `WHERE usuario_id = ?` em todas as consultas SQL.

#### 3. Consequências
* **Positivas:**
  * Proteção contra vazamento de senhas brutas no banco de dados.
  * Impossibilidade de um usuário acessar, editar ou deletar registros pertencentes a outra conta.
* **Trade-offs / Cuidados:**
  * Necessidade de gerenciar a expiração e renovação segura de tokens no cliente.

---
