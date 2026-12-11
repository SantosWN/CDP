# CST-14 — Validação de valores positivos

## Identificação

- **Código:** CST-14
- **Requisito relacionado:** RN01
- **Nome:** Validação de valores financeiros positivos
- **Tipo:** Teste de regra de negócio
- **Prioridade:** Alta

## Objetivo

Verificar se o sistema impede o cadastro de movimentações com valores iguais ou menores que zero.

## Pré-condições

- O usuário deve estar autenticado.
- O formulário de cadastro de movimentações deve estar disponível.

## Procedimento de teste

1. Acessar o formulário de cadastro.
2. Informar o valor 0.
3. Tentar salvar a movimentação.
4. Repetir o procedimento utilizando um valor negativo.
5. Repetir utilizando um campo vazio ou valor não numérico.
6. Verificar as mensagens apresentadas.

## Resultado esperado

O sistema deve rejeitar valores iguais ou menores que zero, campos vazios e valores não numéricos, apresentando uma mensagem de validação ao usuário.

## Evidência

![Login de usuario](./Imagens/Captura%20de%20tela%202026-12-11%20183840.jpg)
![Login de usuario](./Imagens/Captura%20de%20tela%202026-12-11%20183801.jpg)
![Login de usuario](./Imagens/Captura%20de%20tela%202026-12-11%20183742.jpg)

## Resultado obtido

(x) Aprovado  ( ) Reprovado