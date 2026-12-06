### ADR-005 — Estratégia de Bancos Relacionais (MySQL em Nuvem e SQLite Local)

* **Status:** Aceito
* **Data:** 03/12/2026
* **Componentes Afetados:** Scripts de migração SQL (`database/migrations/`), conexão de banco de dados no backend.

#### 1. Contexto
O sistema exige suporte a banco de dados relacional com integridade referencial e chaves estrangeiras. A equipe descartou expressamente a utilização de PostgreSQL devido a requisitos de infraestrutura e complexidade, bem como conteinerização por Docker.

#### 2. Decisão
Adotar uma estratégia dual relacional compatível:
1. **Produção (Nuvem):** Banco de dados **MySQL 8.0** hospedado no serviço gerenciado da plataforma Render.
2. **Desenvolvimento Local e Testes:** Banco de dados **SQLite** em arquivo (`database.sqlite`), executado diretamente pelo backend Node.js local sem dependência de serviços externos ou Docker.
3. Os scripts de criação de tabelas (`001_initial_schema.sql`) devem ser mantidos estritamente compatíveis com ambos os SGBDs.

#### 3. Consequências
* **Positivas:**
  * Desenvolvimento local simples, leve e sem necessidade de subir servidores de banco de dados pesados.
  * Produção em nuvem sustentada por um SGBD relacional consolidado (MySQL).
  * Eliminação completa da necessidade de Docker no ambiente de desenvolvimento.
* **Trade-offs / Cuidados:**
  * Consultas SQL devem evitar funções proprietárias específicas de um único SGBD, mantendo o padrão ANSI SQL.

---