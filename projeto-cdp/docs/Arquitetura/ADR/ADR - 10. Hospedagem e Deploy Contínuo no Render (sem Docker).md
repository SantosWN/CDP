### ADR-010 — Hospedagem e Deploy Contínuo no Render (sem Docker)

* **Status:** Aceito
* **Data:** 05/12/2026
* **Componentes Afetados:** Infraestrutura de deploy, variáveis de ambiente `.env`, repositório GitHub.

#### 1. Contexto
O projeto necessita de uma infraestrutura de hospedagem em nuvem gratuita e estável para a API REST e para o banco de dados. A equipe decidiu não utilizar conteinerização via Docker devido à complexidade desnecessária para o escopo do TCC.

#### 2. Decisão
Utilizar a plataforma **Render (Cloud Application Hosting)**:
* Instância de **Web Service** para a execução da API REST Node.js/Express.
* Instância de **Managed MySQL Database** para o banco de dados relacional de produção.
* Deploy contínuo configurado via integração nativa com o repositório GitHub (gatilho por `git push` na branch principal).

#### 3. Consequências
* **Positivas:**
  * Processo de deploy 100% automatizado e sem necessidade de gerenciar scripts de contêineres Docker.
  * Gerenciamento centralizado e seguro de variáveis de ambiente (`.env`).
* **Trade-offs / Cuidados:**
  * Instâncias gratuitas no Render podem entrar em modo de repouso após inatividade, exigindo uma requisição inicial de *warm-up*.

---