# CST-21 — Segurança e autenticação

## Identificação

- **Código:** CST-21
- **Requisito relacionado:** RNF01
- **Nome:** Segurança e autenticação da aplicação
- **Tipo:** Teste não funcional
- **Prioridade:** Alta

## Objetivo

Verificar se o sistema protege as credenciais dos usuários e exige autenticação para acessar os endpoints protegidos da API.

## Pré-condições

- O backend deve estar disponível.
- Deve existir um usuário cadastrado.
- A API deve possuir autenticação via JWT.

## Procedimento de teste

1. Realizar login com credenciais válidas.
2. Verificar se a API retorna um token JWT.
3. Realizar uma requisição protegida utilizando o token.
4. Repetir a requisição sem enviar o token.
5. Repetir utilizando um token inválido ou expirado.
6. Verificar as respostas da API.

## Resultado esperado

O sistema deve permitir o acesso com um token válido e bloquear requisições sem autenticação válida. As senhas devem permanecer protegidas por hash bcrypt.

## Evidência

![Login de usuario](./Imagens/WhatsApp%20Image%202026-12-12%20at%2000.17.13.jpeg)
![Login de usuario](./Imagens/WhatsApp%20Image%202026-12-12%20at%2000.17.13%20(1).jpeg)
![Login de usuario](./Imagens/WhatsApp%20Image%202026-12-12%20at%2000.17.13%20(2).jpeg)
![Login de usuario](./Imagens/WhatsApp%20Image%202026-12-12%20at%2000.17.13%20(3).jpeg)


## Resultado obtido

(X) Aprovado  ( ) Reprovado