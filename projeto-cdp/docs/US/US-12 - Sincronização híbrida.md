# US-12 — Sincronização híbrida

## Identificação

- **Código:** US-12
- **Nome:** Sincronizar lançamentos financeiros
- **Tipo:** User Story
- **Ator relacionado:** Usuário autenticado
- **Prioridade:** Must
- **Pontos:** A definir

## User Story

**Como** usuário do sistema, **eu quero** que meus lançamentos registrados offline sejam sincronizados automaticamente quando a conexão retornar, **para que** minhas movimentações também sejam armazenadas no banco de dados online.

## Critérios de aceitação

- O sistema deve identificar quando a conexão com a API for restabelecida.
- A aplicação deve enviar a fila local de lançamentos para a API por meio de requisições HTTP.
- Os lançamentos devem ser transmitidos para o MySQL hospedado no Render.
- O sistema deve evitar a duplicação de lançamentos durante a sincronização.
- A validação de duplicidade deve ser realizada por meio de UUID.
- Após a sincronização, os registros devem ter seus status atualizados conforme o processamento realizado.
