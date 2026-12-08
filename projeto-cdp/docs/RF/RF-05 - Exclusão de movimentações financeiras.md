# RF-05 — Exclusão de movimentações financeiras

## Identificação

- **Código:** RF-05
- **Nome:** Excluir movimentações financeiras
- **Tipo:** Requisito Funcional
- **Ator relacionado:** Usuário autenticado
- **Prioridade:** Should

## Descrição

O sistema deve permitir a exclusão de movimentações financeiras do histórico do usuário, removendo os registros selecionados e atualizando os valores totais consolidados.

## User Story relacionada

Como usuário do sistema, eu quero excluir movimentações financeiras do meu histórico, para que eu possa remover registros incorretos ou que não sejam mais necessários.

## Critérios de aceitação

- O sistema deve permitir a exclusão de movimentações financeiras cadastradas.
- O registro selecionado deve ser removido do banco de dados ou armazenamento local.
- Após a exclusão, o valor da movimentação deve ser abatido dos totais consolidados.
- O sistema deve atualizar o histórico de movimentações após a exclusão.
- O saldo financeiro deve refletir a remoção do lançamento.
