# CST-13 — Operação offline

## Identificação

- **Código:** CST-13
- **Requisito relacionado:** RF-11
- **Nome:** Registro de movimentações sem conexão com a API
- **Tipo:** Teste funcional
- **Prioridade:** Alta

## Objetivo

Verificar se o sistema permite registrar movimentações financeiras mesmo quando a API estiver indisponível.

## Pré-condições

- O usuário deve estar autenticado.
- O sistema deve possuir suporte ao armazenamento local.
- Deve ser possível simular a indisponibilidade da API.

## Procedimento de teste

1. Acessar o sistema.
2. Simular a desconexão da API ou da internet.
3. Tentar cadastrar uma nova movimentação financeira.
4. Confirmar o cadastro.
5. Verificar se a movimentação foi armazenada localmente.
6. Conferir se o registro apresenta o status Pendente.

## Resultado esperado

O sistema deve permitir o registro offline, armazenar a movimentação no IndexedDB e identificá-la como pendente de sincronização.

## Evidência

![Login de usuario](./Imagens/)
![Login de usuario](./Imagens/)

## Resultado obtido

( ) Aprovado  ( ) Reprovado