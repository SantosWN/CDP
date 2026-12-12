# CST-18 — Segurança de senhas

## Identificação

- **Código:** CST-18
- **Requisito relacionado:** RN05
- **Nome:** Armazenamento seguro das senhas
- **Tipo:** Teste de regra de negócio
- **Prioridade:** Alta

## Objetivo

Verificar se o sistema armazena as senhas dos usuários utilizando hash seguro, impedindo o armazenamento em texto puro.

## Pré-condições

- O backend deve estar disponível.
- O banco de dados deve estar acessível.
- Deve existir um usuário cadastrado.

## Procedimento de teste

1. Realizar o cadastro de um novo usuário.
2. Acessar o banco de dados.
3. Consultar o registro correspondente ao usuário.
4. Verificar o formato da senha armazenada.
5. Realizar login utilizando a senha original.
6. Verificar se a autenticação funciona corretamente.

## Resultado esperado

O sistema deve armazenar somente o hash da senha utilizando bcrypt, sem retornar a senha original ou seu hash nas respostas da API.

## Evidência

![Login de usuario](./Imagens/WhatsApp%20Image%202026-12-11%20at%2023.17.17.jpeg)



## Resultado obtido

( ) Aprovado  ( ) Reprovado