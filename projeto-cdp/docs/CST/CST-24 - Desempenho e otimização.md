# CST-24 — Desempenho e otimização

## Identificação

- **Código:** CST-24
- **Requisito relacionado:** RNF04
- **Nome:** Desempenho da API e navegação
- **Tipo:** Teste não funcional
- **Prioridade:** Alta

## Objetivo

Verificar se a API e a interface apresentam tempos de resposta dentro dos limites estabelecidos pelo projeto.

## Pré-condições

- A API deve estar disponível.
- O frontend deve estar funcionando.
- Deve existir uma quantidade de movimentações para consulta.

## Procedimento de teste

1. Realizar uma requisição de listagem de movimentações.
2. Medir o tempo de resposta da API.
3. Acessar diferentes páginas da aplicação.
4. Aplicar filtros no histórico de movimentações.
5. Medir o tempo de resposta das operações no frontend.
6. Verificar os resultados obtidos.

## Resultado esperado

A API deve apresentar tempo médio de resposta inferior a 2 segundos nas consultas de listagem. A navegação e aplicação de filtros no frontend devem responder em menos de 300ms.

## Evidência

![Login de usuario](./Imagens/WhatsApp%20Image%202026-12-12%20at%2000.29.25.jpeg)
![Login de usuario](./Imagens/WhatsApp%20Image%202026-12-12%20at%2000.29.25%20(1).jpeg)

## Resultado obtido

(X) Aprovado  ( ) Reprovado