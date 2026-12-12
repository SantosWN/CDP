# CST-17 — Cálculo de saldo financeiro

## Identificação

- **Código:** CST-17
- **Requisito relacionado:** RN04
- **Nome:** Validação do cálculo do saldo líquido
- **Tipo:** Teste de regra de negócio
- **Prioridade:** Alta

## Objetivo

Verificar se o sistema calcula corretamente o saldo líquido considerando as receitas e despesas do período selecionado.

## Pré-condições

- O usuário deve estar autenticado.
- Devem existir receitas e despesas cadastradas.

## Procedimento de teste

1. Cadastrar uma receita de R$ 1.000,00.
2. Cadastrar uma despesa de R$ 300,00.
3. Acessar o dashboard.
4. Selecionar o período correspondente às movimentações.
5. Conferir o saldo líquido apresentado.
6. Comparar o resultado com o cálculo manual.

## Resultado esperado

O sistema deve apresentar o saldo líquido de R$ 700,00, considerando a fórmula:

**Saldo = Total de Receitas - Total de Despesas.**

O mesmo cálculo deve ser respeitado durante a operação offline.

## Evidência

![Login de usuario](./Imagens/Captura%20de%20tela%202026-12-11%20191133.jpg)

## Resultado obtido

(X) Aprovado  ( ) Reprovado