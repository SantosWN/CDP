# CST-15 — Classificação de tipo de movimentação

## Identificação

- **Código:** CST-15
- **Requisito relacionado:** RN02
- **Nome:** Validação do tipo de movimentação
- **Tipo:** Teste de regra de negócio
- **Prioridade:** Alta

## Objetivo

Verificar se o sistema permite somente os tipos Receita e Despesa nas movimentações financeiras.

## Pré-condições

- O usuário deve estar autenticado.
- O formulário de movimentações deve estar disponível.

## Procedimento de teste

1. Acessar o formulário de cadastro.
2. Selecionar o tipo Receita.
3. Verificar se o cadastro é permitido.
4. Repetir o procedimento selecionando Despesa.
5. Tentar enviar um tipo diferente dos valores permitidos diretamente pela API.
6. Verificar a resposta do sistema.

## Resultado esperado

O sistema deve aceitar somente os tipos Receita e Despesa, rejeitando qualquer classificação diferente das opções permitidas.

## Evidência

![Login de usuario](./Imagens/Captura%20de%20tela%202026-12-11%20190149.jpg)


## Resultado obtido

(X) Aprovado  ( ) Reprovado