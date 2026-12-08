# User Stories (US) — CONTROLE DE DESPESAS PESSOAIS (CDP)

> Sistema de Controle de Despesas Pessoais — Web e Mobile Web

As User Stories (US) descrevem as necessidades e expectativas dos usuários em relação ao sistema CDP — Controle de Despesas Pessoais. Elas representam as funcionalidades sob a perspectiva de quem utiliza a aplicação, demonstrando o que o usuário deseja realizar e qual benefício espera obter.

Cada User Story é estruturada seguindo o modelo "Como, quero, para que", identificando o ator relacionado, a funcionalidade desejada e o objetivo que se pretende alcançar. Além disso, cada história apresenta critérios de aceitação que definem as condições necessárias para considerar a funcionalidade implementada corretamente.

Cada User Story é documentada em um arquivo próprio — e não apenas em uma tabela resumida — permitindo detalhar individualmente as necessidades dos usuários e suas respectivas condições de aceitação. Essa organização facilita o acompanhamento do desenvolvimento, a validação das funcionalidades e a comunicação entre os integrantes da equipe.

Use a tabela abaixo para navegar até a User Story desejada, ou a tabela de resumo por categoria para identificar rapidamente a funcionalidade, o usuário envolvido e sua prioridade no desenvolvimento.

## Índice de User Stories

| ID | Arquivo | Resumo |
|---|---|---|
| US-01 | [US - 01. Cadastro e Login de Usuários](US-01%20-%20Cadastro%20e%20login%20de%20usuários.md) | Permitir que visitantes criem uma conta e usuários cadastrados realizem login para acessar o sistema. |
| US-02 | [US - 02. Cadastro de Lançamentos Financeiros](US-02%20-%20Cadastro%20de%20lançamentos%20financeiros.md) | Permitir o registro de receitas e despesas com suas respectivas informações. |
| US-03 | [US - 03. Consulta de Movimentações Financeiras](US-03%20-%20Consulta%20de%20movimentações%20financeiras.md) | Permitir que o usuário consulte suas próprias movimentações financeiras. |
| US-04 | [US - 04. Edição de Movimentações Financeiras](US-04%20-%20Edição%20de%20movimentações%20financeiras.md) | Permitir a atualização dos dados de movimentações financeiras cadastradas. |
| US-05 | [US - 05. Exclusão de Movimentações Financeiras](US-05%20-%20Exclusão%20de%20movimentações%20financeiras.md) | Permitir a exclusão de movimentações financeiras do histórico. |
| US-06 | [US - 06. Resumo Financeiro Mensal](US-06%20-%20Resumo%20financeiro%20mensal.md) | Permitir a visualização de receitas, despesas e saldo líquido mensal. |
| US-07 | [US - 07. Categorização de Movimentações](US-07%20-%20Categorização%20de%20movimentações.md) | Permitir a organização das movimentações por categorias financeiras. |
| US-08 | [US - 08. Pesquisa e Filtragem de Movimentações](US-08%20-%20Pesquisa%20e%20filtragem%20de%20movimentações.md) | Permitir a localização de movimentações por descrição e intervalo de datas. |
| US-09 | [US - 09. Interface Responsiva](US-09%20-%20Interface%20responsiva.md) | Permitir o acesso ao sistema por computadores, tablets e celulares. |
| US-10 | [US - 10. Instalação como PWA](US-10%20-%20Instalação%20como%20PWA.md) | Permitir a instalação da aplicação como Progressive Web App. |
| US-11 | [US - 11. Operação Offline](US-11%20-%20Operação%20offline.md) | Permitir o registro de movimentações financeiras mesmo sem conexão com a internet. |
| US-12 | [US - 12. Sincronização Híbrida](US-12%20-%20Sincronização%20híbrida.md) | Permitir a sincronização automática dos lançamentos locais com o banco de dados online. |


## Resumo por categoria

| ID | Categoria | Ator relacionado | Prioridade |
|---|---|---|---|
| US-01 | Autenticação e gerenciamento de usuários | Visitante / Usuário cadastrado | Must |
| US-02 | Gerenciamento de lançamentos | Usuário autenticado | Must |
| US-03 | Consulta de movimentações | Usuário autenticado | Must |
| US-04 | Edição de movimentações | Usuário autenticado | Should |
| US-05 | Exclusão de movimentações | Usuário autenticado | Should |
| US-06 | Resumo e indicadores financeiros | Usuário autenticado | Must |
| US-07 | Organização por categorias | Usuário autenticado | Should |
| US-08 | Pesquisa e filtragem | Usuário autenticado | Should |
| US-09 | Interface e responsividade | Usuário do sistema | Must |
| US-10 | Aplicação Web Progressiva (PWA) | Usuário do sistema | Should |
| US-11 | Operação offline | Usuário autenticado | Must |
| US-12 | Sincronização de dados | Usuário autenticado | Must |


## Relação entre User Stories e Requisitos Funcionais

| User Story | Requisito Funcional relacionado |
|---|---|
| US-01 | RF-01 |
| US-02 | RF-02 |
| US-03 | RF-03 |
| US-04 | RF-04 |
| US-05 | RF-05 |
| US-06 | RF-06 |
| US-07 | RF-07 |
| US-08 | RF-08 |
| US-09 | RF-09 |
| US-10 | RF-10 |
| US-11 | RF-11 |
| US-12 | RF-12 |


---

**Observação:** As prioridades seguem a classificação MoSCoW definida no planejamento do projeto:

- **Must:** funcionalidade obrigatória.
- **Should:** funcionalidade importante.
- **Could:** funcionalidade desejável.

Os pontos de cada User Story devem ser definidos pela equipe durante o planejamento e a estimativa de esforço de desenvolvimento.
