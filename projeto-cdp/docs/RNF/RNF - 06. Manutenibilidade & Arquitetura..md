### RNF06 — Manutenibilidade & Arquitetura
* **Identificação:** RNF06
* **Descrição:** Manter o código-fonte organizado de forma modular, com separação clara de responsabilidades entre frontend e backend, além de documentação e scripts de migração de banco.
* **User Story Relacionada:** *“Como desenvolvedor ou orientador do projeto, quero um código limpo e padronizado para facilitar correções, auditorias ou inclusão de novas funcionalidades.”*
* **Critérios de Aceitação:**
  1. O repositório deve manter a separação estrita entre a aplicação frontend (`frontend/src`) e a API backend (`backend/src`).
  2. O banco de dados deve utilizar scripts de migração (`database/migrations`) compatíveis tanto com PostgreSQL (produção no Render) quanto com SQLite (desenvolvimento local).
  3. As configurações de conexão com a API e banco de dados devem ser gerenciadas exclusivamente via variáveis de ambiente (`.env`).

---