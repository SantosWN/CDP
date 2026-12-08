# US-01 - Cadastro e login de usuários

## Identificação

- **Código:** US-01
- **Nome:** Cadastro e login de usuários
- **Tipo:** User Story
- **Ator relacionado:** Visitante / Usuário cadastrado
- **Prioridade:** Must
- **Pontos:** A definir

## User Story

**Como** visitante do sistema, **eu quero** criar uma conta e realizar login utilizando minhas credenciais, **para que** eu possa acessar a aplicação e gerenciar minhas informações financeiras de maneira segura.

## Critérios de aceitação

- O sistema deve permitir o cadastro de novos usuários.
- O sistema deve disponibilizar um formulário de login.
- O e-mail informado deve possuir um formato válido.
- A senha deve ser armazenada utilizando hash seguro (bcrypt).
- O sistema deve validar as credenciais durante o login.
- Após um login válido, o sistema deve retornar um token JWT.
