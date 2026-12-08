# RF-03 — Consulta de movimentações financeiras

## Identificação

- **Código:** RF-03
- **Nome:** Consultar movimentações financeiras
- **Tipo:** Requisito Funcional
- **Ator relacionado:** Usuário autenticado
- **Prioridade:** Must

## Descrição

O sistema deve permitir a consulta das movimentações financeiras cadastradas pelo usuário autenticado, apresentando somente os registros associados à sua conta.

## User Story relacionada

Como usuário do sistema, eu quero consultar minhas movimentações financeiras cadastradas, para que eu possa acompanhar minhas receitas e despesas de maneira individual.

## Critérios de aceitação

- O sistema deve disponibilizar a consulta das movimentações financeiras cadastradas.
- O sistema deve identificar o usuário autenticado durante a consulta.
- O sistema deve retornar somente as movimentações associadas ao usuário autenticado.
- Os registros devem ser vinculados ao respectivo usuario_id.
- O sistema não deve apresentar movimentações pertencentes a outros usuários.
