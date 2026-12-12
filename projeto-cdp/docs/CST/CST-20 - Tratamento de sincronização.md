# CST-20 — Tratamento de sincronização

## Identificação

- **Código:** CST-20
- **Requisito relacionado:** RN07
- **Nome:** Sincronização de movimentações offline
- **Tipo:** Teste de regra de negócio
- **Prioridade:** Alta

## Objetivo

Verificar se o sistema sincroniza corretamente as movimentações armazenadas localmente após o restabelecimento da conexão com a API.

## Pré-condições

- O usuário deve estar autenticado.
- Deve existir pelo menos uma movimentação pendente.
- A API deve estar disponível para receber os registros.

## Procedimento de teste

1. Desconectar a aplicação da API.
2. Cadastrar uma movimentação financeira.
3. Verificar se o registro recebe o status Pendente.
4. Restabelecer a conexão.
5. Aguardar ou iniciar a sincronização.
6. Verificar se a movimentação foi enviada à API.
7. Conferir se o status Pendente foi removido após a confirmação.

## Resultado esperado

O sistema deve enviar os registros pendentes para a API, evitar duplicações por meio do UUID e remover o status Pendente somente após a confirmação da sincronização.

## Evidência

![Login de usuario](./Imagens/WhatsApp%20Image%202026-12-11%20at%2023.36.54.jpeg)
![Login de usuario](./Imagens/WhatsApp%20Image%202026-12-11%20at%2023.36.54%20(1).jpeg)
![Login de usuario](./Imagens/WhatsApp%20Image%202026-12-11%20at%2023.36.54%20(3).jpeg)
![Login de usuario](./Imagens/WhatsApp%20Image%202026-12-11%20at%2023.36.54%20(4).jpeg)
![Login de usuario](./Imagens/WhatsApp%20Image%202026-12-11%20at%2023.36.54%20(5).jpeg)
![Login de usuario](./Imagens/WhatsApp%20Image%202026-12-12%20at%2000.02.48.jpeg)


## Resultado obtido

(X) Aprovado  ( ) Reprovado