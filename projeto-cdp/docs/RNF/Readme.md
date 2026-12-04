# CDP (Controle De Despesas) — Especificação Detalhada dos Requisitos Não Funcionais (RNF)

Documento de especificação técnica contendo a lista completa dos **Requisitos Não Funcionais (RNF)** do projeto **CDP (Controle De Despesas)** — Sistema Híbrido de Controle de Despesas Pessoais.

Cada requisito apresenta sua **Identificação**, **Descrição**, **User Story Relacionada** e **Critérios de Aceitação** detalhados.

---

## 📋 Lista Detalhada dos Requisitos Não Funcionais





### RNF03 — Responsividade
* **Identificação:** RNF03
* **Descrição:** Adaptar a interface do sistema dinamicamente para diferentes tamanhos de tela e dispositivos (Desktop, Tablet e Celulares/Mobile Web).
* **User Story Relacionada:** *“Como usuário, quero utilizar o CDP tanto no computador de casa quanto no navegador do meu celular mantendo a mesma facilidade de uso.”*
* **Critérios de Aceitação:**
  1. A interface desenvolvida com React e Bootstrap deve ajustar seu layout automaticamente para resoluções desde 320px (smartphones) até 4K (monitores desktop) sem quebra de elementos ou rolagem horizontal indesejada.
  2. Todos os botões e campos interativos devem possuir dimensões adequadas (mínimo de 44x44px) para acionamento por toque (*touch*) em telas mobile.
  3. A aplicação deve utilizar uma base única de código frontend React compartilhada entre a versão desktop e a versão mobile web.

---

### RNF04 — Desempenho & Otimização
* **Identificação:** RNF04
* **Descrição:** Assegurar tempos de resposta rápidos na API e carregamento ágil das telas e gráficos no cliente.
* **User Story Relacionada:** *“Como usuário, quero que o sistema carregue minhas movimentações e altere filtros de forma instantânea para não perder tempo.”*
* **Critérios de Aceitação:**
  1. O tempo médio de resposta da API hospedada no Render para consultas de listagem deve ser inferior a 2 segundos sob conexão estável.
  2. A navegação entre páginas e a aplicação de filtros no frontend React (gerado via Vite) devem responder em menos de 300ms.
  3. As tabelas do banco de dados relacional (MySQL no Render / SQLite local) devem possuir índices criados nas colunas `usuario_id` e `data` para otimizar as buscas.

---

### RNF05 — Operação Híbrida & Tratamento de Indisponibilidade (Online / Offline)
* **Identificação:** RNF05
* **Descrição:** Priorizar a comunicação com a API online no Render e chavear automaticamente para armazenamento/backend local offline caso a conexão falhe ou esteja indisponível.
* **User Story Relacionada:** *“Como usuário, quero continuar cadastrando minhas despesas mesmo quando estiver sem sinal de internet, para que o sistema salve tudo localmente e envie para a nuvem quando a conexão retornar.”*
* **Critérios de Aceitação:**
  1. O cliente frontend deve tentar realizar requisições primariamente para a API online no Render.
  2. Ao detectar falha de rede ou queda da API, o sistema deve gravar os lançamentos no armazenamento local (**IndexedDB** / banco local **SQLite**) sem emitir erros travantes para o usuário.
  3. As movimentações salvas offline devem ser mantidas em uma fila local e sincronizadas automaticamente com a API online no Render assim que a conexão for reestabelecida, tratando eventuais duplicações.

---

### RNF06 — Manutenibilidade & Arquitetura
* **Identificação:** RNF07
* **Descrição:** Manter o código-fonte organizado de forma modular, com separação clara de responsabilidades entre frontend e backend, além de documentação e scripts de migração de banco.
* **User Story Relacionada:** *“Como desenvolvedor ou orientador do projeto, quero um código limpo e padronizado para facilitar correções, auditorias ou inclusão de novas funcionalidades.”*
* **Critérios de Aceitação:**
  1. O repositório deve manter a separação estrita entre a aplicação frontend (`frontend/src`) e a API backend (`backend/src`).
  2. O banco de dados deve utilizar scripts de migração (`database/migrations`) compatíveis tanto com PostgreSQL (produção no Render) quanto com SQLite (desenvolvimento local).
  3. As configurações de conexão com a API e banco de dados devem ser gerenciadas exclusivamente via variáveis de ambiente (`.env`).

---

### RNF07 — Integridade de Dados & Regras Financeiras
* **Identificação:** RNF08
* **Descrição:** Garantir a precisão dos cálculos financeiros, a validação de tipos e formatos de entrada e a integridade referencial dos dados no banco.
* **User Story Relacionada:** *“Como usuário, quero ter certeza absoluta de que os valores monetários salvos não sofrerão erros de arredondamento ou distorções no cálculo do meu saldo.”*
* **Critérios de Aceitação:**
  1. Todos os valores monetários devem ser armazenados no banco de dados como números inteiros representando centavos (exemplo: R$ 15,30 é armazenado como `1530`), evitando imprecisões de ponto flutuante.
  2. As validações no frontend e backend devem rejeitar movimentações com valores menores ou iguais a zero ou com datas inválidas.
  3. O banco relacional deve aplicar restrições de chave estrangeira (*Foreign Keys*), garantindo que toda movimentação esteja vinculada a um usuário e a uma categoria válidos.

---

## Tabela Resumo da Especificação RNF

| ID | Requisito | Categoria | User Story Relacionada | Critério Principal de Aceitação |
| :--- | :--- | :--- | :--- | :--- |
| **RNF01** | Segurança & Autenticação | Proteção de Dados | Criar conta e logar com segurança | Senhas com `bcrypt`, tokens `JWT` e isolamento por `usuario_id`. |
| **RNF02** | Usabilidade & Interface | UX / UI | Visualizar saldo e resumo facilmente | Dashboard claro, formulário simples e busca em histórico. |
| **RNF03** | Responsividade | Interface Adaptável | Usar no PC ou no celular | Layout fluido (React + Bootstrap) sem quebra em telas de 320px a 4K. |
| **RNF04** | Desempenho & Otimização | Eficiência | Transições e consultas rápidas | API < 2s, navegação frontend < 300ms e índices SQL. |
| **RNF05** | Operação Híbrida | Resiliência / Disponibilidade | Usar online e salvar offline | API Render prioritária com fallback para IndexedDB/SQLite local. |
| **RNF06** | Manutenibilidade | Arquitetura | Manter e evoluir código facilmente | Separação frontend/backend, migrações SQL e suporte a `.env`. |
| **RNF07** | Integridade de Dados | Consistência Financeira | Confiança total nos valores e cálculos | Valores salvos em centavos (inteiros), validação de positivos e FKs. |
