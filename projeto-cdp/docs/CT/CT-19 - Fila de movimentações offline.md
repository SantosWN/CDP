# CST-19 — Fila de movimentações offline

## Identificação

- **Código:** CST-19
- **Requisito relacionado:** RN06
- **Nome:** Armazenamento de movimentações pendentes
- **Tipo:** Teste de regra de negócio
- **Prioridade:** Alta

## Objetivo

Verificar se as movimentações cadastradas sem conexão são armazenadas localmente e identificadas como pendentes de sincronização.

## Pré-condições

- O usuário deve estar autenticado.
- O sistema deve possuir suporte ao IndexedDB.
- A API deve estar indisponível ou sem conexão.

## Procedimento de teste

1. Acessar o sistema.
2. Desconectar a conexão com a API.
3. Cadastrar uma movimentação financeira.
4. Verificar se o registro aparece na interface.
5. Conferir se possui o status Pendente.
6. Atualizar a página e verificar se o registro continua armazenado.

## Resultado esperado

A movimentação deve ser armazenada no IndexedDB com um identificador único temporário (UUID) e status Pendente, permanecendo disponível até a sincronização.

## Evidência

![Login de usuario](./Imagens/WhatsApp%20Image%202026-12-11%20at%2023.23.47.jpeg)
![Login de usuario](./Imagens/WhatsApp%20Image%202026-12-11%20at%2023.23.47%20(1).jpeg)
![Login de usuario](./Imagens/WhatsApp%20Image%202026-12-11%20at%2023.23.47%20(2).jpeg)

## Resultado obtido

( ) Aprovado  ( ) Reprovado