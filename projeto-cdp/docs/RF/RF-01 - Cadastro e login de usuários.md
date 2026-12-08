# RF-01 — Cadastro e login de usuários

## Identificação

- **Código:** RF-01
- **Nome:** Cadastrar e autenticar usuários
- **Tipo:** Requisito Funcional
- **Ator relacionado:** Visitante / Usuário cadastrado
- **Prioridade:** Must

## Descrição

O sistema deve permitir o cadastro e login de usuários, realizando a verificação das credenciais e a geração de um token de sessão para possibilitar o acesso às funcionalidades da aplicação.

## User Story relacionada

Como usuário do sistema, eu quero criar uma conta e realizar login com minhas credenciais, para que eu possa acessar e gerenciar minhas informações financeiras de maneira segura.

## Critérios de aceitação

- O sistema deve permitir o cadastro de novos usuários.
- O sistema deve permitir que usuários cadastrados realizem login.
- O e-mail informado deve possuir um formato válido.
- A senha deve ser armazenada utilizando hash seguro (bcrypt).
- O sistema deve verificar as credenciais durante o login.
- Um token JWT deve ser retornado após a realização de um login válido.
