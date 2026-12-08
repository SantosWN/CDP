# RF-12 — Sincronização híbrida

## Identificação

- **Código:** RF-12
- **Nome:** Sincronizar lançamentos financeiros
- **Tipo:** Requisito Funcional
- **Ator relacionado:** Usuário autenticado
- **Prioridade:** Must

## Descrição

O sistema deve executar uma sincronização híbrida, enviando a fila de lançamentos armazenados offline para a API online no Render assim que a conexão for restabelecida.

## User Story relacionada

Como usuário do sistema, eu quero que meus lançamentos registrados offline sejam sincronizados automaticamente quando a conexão retornar, para que minhas movimentações sejam armazenadas também no banco de dados online.

## Critérios de aceitação

- O sistema deve identificar quando a conexão com a API for restabelecida.
- A aplicação deve enviar a fila local de lançamentos para a API por meio de requisições HTTP.
- Os lançamentos devem ser transmitidos para o MySQL hospedado no Render.
- O sistema deve evitar a duplicação de lançamentos durante a sincronização.
- A validação de duplicidade deve ser realizada por meio de UUID.
- Após a sincronização, os registros pendentes devem ser atualizados conforme o processamento realizado.
