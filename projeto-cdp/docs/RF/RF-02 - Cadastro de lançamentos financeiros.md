# RF-02 — Cadastro de lançamentos financeiros

## Identificação

- **Código:** RF-02
- **Nome:** Registrar lançamentos financeiros
- **Tipo:** Requisito Funcional
- **Ator relacionado:** Usuário autenticado
- **Prioridade:** Must

## Descrição

O sistema deve permitir o cadastro de lançamentos financeiros, sejam receitas ou despesas, informando o valor, a data, a descrição e a categoria correspondente.

## User Story relacionada

Como usuário do sistema, eu quero registrar minhas receitas e despesas informando seus respectivos dados, para que eu possa acompanhar e organizar minhas movimentações financeiras.

## Critérios de aceitação

- O sistema deve disponibilizar um formulário para cadastrar lançamentos financeiros.
- O formulário deve permitir informar valor, data, descrição e categoria.
- O valor informado deve ser numérico e maior que zero.
- A data informada deve ser válida.
- O tipo do lançamento deve ser obrigatoriamente "Receita" ou "Despesa".
- O sistema deve validar as informações antes de registrar o lançamento.
