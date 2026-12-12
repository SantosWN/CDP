# CST-16 — Propriedade dos dados

## Identificação

- **Código:** CST-16
- **Requisito relacionado:** RN03
- **Nome:** Isolamento das movimentações entre usuários
- **Tipo:** Teste de regra de negócio
- **Prioridade:** Alta

## Objetivo

Verificar se cada usuário consegue acessar, editar e excluir somente suas próprias movimentações financeiras.

## Pré-condições

- Devem existir pelo menos dois usuários cadastrados.
- Cada usuário deve possuir movimentações financeiras próprias.
- Ambos devem conseguir realizar autenticação.

## Procedimento de teste

1. Realizar login com o primeiro usuário.
2. Consultar suas movimentações financeiras.
3. Tentar acessar uma movimentação pertencente ao segundo usuário.
4. Tentar editar ou excluir o registro de outro usuário.
5. Verificar a resposta da API.
6. Repetir o procedimento utilizando a segunda conta.

## Resultado esperado

O sistema deve permitir acesso somente às movimentações pertencentes ao usuário autenticado, bloqueando tentativas de consulta.

## Evidência
## Usuario 1
![Login de usuario](./Imagens/Captura%20de%20tela%202026-12-11%20181436.jpg)

## Usuario 2
![Login de usuario](./Imagens/Captura%20de%20tela%202026-12-11%20181041.jpg)


## Resultado obtido

(X) Aprovado  ( ) Reprovado