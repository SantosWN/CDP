
# Requisitos Funcionais (RF) — CONTROLE DE DESPESAS PESSOAIS (CDP)

> Sistema de Controle de Despesas Pessoais — Web e Mobile Web

Os requisitos funcionais (RF) definem as funcionalidades e operações que o sistema CDP — Controle de Despesas Pessoais deve disponibilizar aos seus usuários. Eles descrevem os comportamentos esperados da aplicação, estabelecendo o que o sistema deve permitir realizar para atender às necessidades de gerenciamento financeiro pessoal.

Cada requisito funcional descreve uma funcionalidade específica, apresentando sua identificação, nome, tipo, ator relacionado, prioridade, descrição, User Story relacionada e critérios de aceitação. Essa organização serve como referência para o desenvolvimento, implementação e validação das funcionalidades do sistema.

Cada requisito é documentado em um arquivo próprio — e não apenas em uma tabela resumida — permitindo detalhar individualmente seu funcionamento e suas condições de aceitação. Isso facilita a organização, o versionamento e a manutenção da documentação durante a evolução do projeto.

Use a tabela abaixo para navegar até o requisito desejado, ou a tabela de resumo por categoria para identificar rapidamente a funcionalidade e sua prioridade no desenvolvimento.

## Índice de Requisitos Funcionais

| ID | Arquivo | Resumo |
|---|---|---|
| RF-01 | [RF - 01. Cadastro e Login de Usuários](RF-01%20-%20Cadastro%20e%20login%20de%20usuários.md) | Permitir o cadastro e a autenticação de usuários por meio de credenciais e token JWT. |
| RF-02 | [RF - 02. Cadastro de Lançamentos Financeiros](RF-02%20-%20Cadastro%20de%20lançamentos%20financeiros.md) | Permitir o registro de receitas e despesas com valor, data, descrição e categoria. |
| RF-03 | [RF - 03. Consulta de Movimentações Financeiras](RF-03%20-%20Consulta%20de%20movimentações%20financeiras.md) | Permitir a consulta das movimentações financeiras pertencentes ao usuário autenticado. |
| RF-04 | [RF - 04. Edição de Movimentações Financeiras](RF-04%20-%20Edição%20de%20movimentações%20financeiras.md) | Permitir a edição dos dados de movimentações financeiras cadastradas. |
| RF-05 | [RF - 05. Exclusão de Movimentações Financeiras](RF-05%20-%20Exclusão%20de%20movimentações%20financeiras.md) | Permitir a exclusão de movimentações do histórico e atualização dos totais. |
| RF-06 | [RF - 06. Resumo Financeiro Mensal](RF-06%20-%20Resumo%20financeiro%20mensal.md) | Calcular e apresentar o saldo líquido, as receitas e as despesas do período selecionado. |
| RF-07 | [RF - 07. Categorização de Movimentações](RF-07%20-%20Categorização%20de%20movimentações.md) | Permitir a classificação das movimentações por categorias financeiras. |
| RF-08 | [RF - 08. Pesquisa e Filtragem de Movimentações](RF-08%20-%20Pesquisa%20e%20filtragem%20de%20movimentações.md) | Permitir a pesquisa por descrição e a filtragem por intervalo de datas. |
| RF-09 | [RF - 09. Interface Responsiva](RF-09%20-%20Interface%20responsiva.md) | Adaptar a interface para computadores, tablets e dispositivos móveis. |
| RF-10 | [RF - 10. Instalação como PWA](RF-10%20-%20Instalação%20como%20PWA.md) | Permitir a instalação da aplicação como Progressive Web App. |
| RF-11 | [RF - 11. Operação Offline](RF-11%20-%20Operação%20offline.md) | Permitir o registro de movimentações offline utilizando IndexedDB. |
| RF-12 | [RF - 12. Sincronização Híbrida](RF-12%20-%20Sincronização%20híbrida.md) | Sincronizar automaticamente os lançamentos locais com a API após o restabelecimento da conexão. |

## Resumo por categoria

| ID | Categoria | Camada principal de implementação |
|---|---|---|
| RF-01 | Autenticação e gerenciamento de usuários | Frontend + Backend |
| RF-02 | Gerenciamento de lançamentos | Frontend + Backend + Banco |
| RF-03 | Consulta e controle de acesso | Frontend + Backend + Banco |
| RF-04 | Edição de dados | Frontend + Backend + Banco |
| RF-05 | Exclusão de dados | Frontend + Backend + Banco |
| RF-06 | Cálculos e indicadores financeiros | Backend + Frontend |
| RF-07 | Organização de dados | Frontend + Backend + Banco |
| RF-08 | Pesquisa e filtragem | Frontend + Backend |
| RF-09 | Interface e responsividade | Frontend (React + Bootstrap) |
| RF-10 | Aplicação Web Progressiva (PWA) | Frontend (Manifest + Service Worker) |
| RF-11 | Operação offline | Frontend (IndexedDB) |
| RF-12 | Sincronização de dados | Frontend + Backend + Banco |

---

**Observação:** As prioridades seguem a classificação MoSCoW definida no planejamento do projeto:

- **Must:** funcionalidade obrigatória.
- **Should:** funcionalidade importante.
- **Could:** funcionalidade desejável.

A divisão por camadas indica onde cada funcionalidade é principalmente implementada, podendo envolver outras camadas da aplicação conforme a necessidade técnica.
