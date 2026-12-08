# US-11 — Operação offline

## Identificação

- **Código:** US-11
- **Nome:** Registrar movimentações offline
- **Tipo:** User Story
- **Ator relacionado:** Usuário autenticado
- **Prioridade:** Must
- **Pontos:** A definir

## User Story

**Como** usuário do sistema, **eu quero** registrar movimentações financeiras mesmo sem conexão com a internet, **para que** eu possa continuar utilizando a aplicação quando a API estiver indisponível.

## Critérios de aceitação

- O sistema deve permitir o registro de lançamentos mesmo sem conexão com a API.
- Os lançamentos realizados offline devem ser armazenados localmente no IndexedDB.
- Os registros armazenados offline devem receber o status "Pendente".
- A indisponibilidade da API não deve impedir o registro de novas movimentações.
- O sistema deve armazenar os dados sem apresentar erros ao usuário.
