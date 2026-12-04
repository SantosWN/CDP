### RNF01 — Segurança & Autenticação
* **Identificação:** RNF01
* **Descrição:** Garantir a proteção das credenciais dos usuários, a autenticação segura das sessões e o isolamento total dos dados financeiros entre diferentes contas.
* **User Story Relacionada:** *“Como usuário, quero criar uma conta e realizar login de forma segura para ter a garantia de que apenas eu poderei visualizar e gerenciar minhas movimentações financeiras.”*
* **Critérios de Aceitação:**
  1. As senhas cadastradas nunca devem ser salvas em texto puro; o backend deve aplicar hash de senha com o algoritmo `bcrypt` (fator de custo mínimo de 10) antes da persistência.
  2. As requisições à API online (Render) devem ser autenticadas via tokens `JWT` (JSON Web Token) transmitidos no cabeçalho `Authorization: Bearer <token>`.
  3. Todos os endpoints da API REST devem validar a propriedade do registro (`usuario_id`), impedindo estritamente que um usuário acesse ou modifique dados de outros usuários.

---