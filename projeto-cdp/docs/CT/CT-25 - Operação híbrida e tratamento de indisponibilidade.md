# CST-25 — Operação híbrida e tratamento de indisponibilidade

## Identificação

- **Código:** CST-25
- **Requisito relacionado:** RNF05
- **Nome:** Funcionamento online e offline
- **Tipo:** Teste não funcional
- **Prioridade:** Alta

## Objetivo

Verificar se o sistema consegue alternar entre a API online e o armazenamento local quando ocorre uma falha de conexão.

## Pré-condições

- O usuário deve estar autenticado.
- A API online deve estar disponível inicialmente.
- O sistema deve possuir armazenamento local configurado.

## Procedimento de teste

1. Acessar o sistema com conexão ativa.
2. Realizar o cadastro de uma movimentação.
3. Simular uma falha de conexão com a API.
4. Cadastrar outra movimentação.
5. Verificar se o registro foi armazenado localmente.
6. Restabelecer a conexão.
7. Verificar se o sistema realiza a sincronização.

## Resultado esperado

O sistema deve priorizar a API online e, quando houver indisponibilidade, armazenar as movimentações localmente. Após o restabelecimento da conexão, os registros devem ser sincronizados sem duplicações.

## Evidência

![Login de usuario](./Imagens/)
![Login de usuario](./Imagens/)

## Resultado obtido

( ) Aprovado  ( ) Reprovado (x) Pendente