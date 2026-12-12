# CDP - Controle De Despesas

O **CDP** é uma aplicação web responsiva para controle de finanças pessoais. Permite cadastrar usuários, registrar receitas e despesas, organizar lançamentos por categoria e acompanhar o resumo financeiro mensal.

O projeto combina um frontend em React com uma API REST em Node.js/Express e suporte híbrido a bancos SQLite e MySQL.

## Funcionalidades

- Cadastro e autenticação de usuários
- Registro de receitas e despesas em centavos
- Categorias padrão e categorias disponíveis ao usuário
- Consulta e exclusão de movimentações
- Resumo financeiro mensal por período selecionado
- Filtro por mês no painel no formato `AAAA-MM`
- Distribuição das despesas por categoria
- Histórico de lançamentos
- Interface responsiva para computador e celular
- Salvamento local no IndexedDB quando a API está indisponível
- Sincronização da fila offline pelo identificador `uuid_local`
- Uso de SQLite no desenvolvimento local e MySQL em produção

### Resumo financeiro mensal (RF-06)

O painel permite selecionar o mês desejado e apresenta somente os lançamentos
desse período. O usuário autenticado pode acompanhar:

- Total de receitas do período
- Total de despesas do período
- Saldo líquido
- Distribuição das despesas por categoria

O saldo líquido é calculado em centavos pela diferença entre os totais:

```text
Saldo Líquido = Total de Receitas - Total de Despesas
```

Na API, o período pode ser informado em `GET /api/movimentacoes/resumo?mes=AAAA-MM`.
Quando o parâmetro não é enviado, o backend considera o mês atual. A resposta inclui
`receita_centavos`, `despesa_centavos`, `saldo_centavos` e a distribuição das
despesas por categoria.

## Arquitetura

```text
Navegador React
    |
    | REST / JWT
    v
API Node.js + Express
    |
    +-- SQLite (desenvolvimento local)
    +-- MySQL (produção)
```

O frontend tenta primeiro a API local e, em localhost, utiliza a API configurada no Render caso a API local não responda. Fora do localhost, usa diretamente a URL online configurada.

## Tecnologias

- React 19
- TypeScript
- Vite
- Node.js 20+
- Express
- SQLite
- MySQL
- JWT
- bcrypt/bcryptjs
- IndexedDB

## Estrutura do projeto

```text
projeto-cdp/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── database.js          # Conexão MySQL/SQLite
│   │   ├── controllers/
│   │   │   ├── authController.js    # Lógica de Login e Registro
│   │   │   ├── categoryController.js# Lógica de Categorias
│   │   │   ├── movimentacaoController.js # #Lógica das Movimentações
│   │   │   └── syncController.js # Sincroniza a fila de requisições Online / Offline.
│   │   │   
│   │   ├── middlewares/
│   │   │   └── authMiddleware.js    # Proteção de rotas com JWT
│   │   ├── routes/
│   │   │   ├── authRoutes.js
│   │   │   ├── categoryRoutes.js
│   │   │   ├── syncRoutes.js
│   │   │   └── movimentacaoRoutes.js
│   │   └── app.js                   # Setup do Express e Middlewares
│   ├── package.json
│   └── server.js                    # Ponto de entrada do servidor backend
├── frontend/
│   ├── public/
│   │   ├── favicon_what64x64.ico
│   │   ├── favicon64x64.ico
│   │   ├── icon-192.png             # Ícone PWA 192x192
│   │   ├── icon-512.png             # Ícone PWA 512x512
│   │   └── manifest.json            # Manifesto PWA
│   ├── src/
│   │   ├── components/              # Componentes reutilizáveis (Navbar, Cards, Modais)
│   │   ├── dados/ categorias.json # Lista de categorias
│   │   ├── logica / distribuicao-despesas.ts, saldo.ts, transacoes.ts, useAuthSessions.ts, useLogin.ts e useTransactions.ts # Logica das operações financeiras do projeto.      
│   │   ├── services/                # Configuração do Axios e OfflineStorage (IndexedDB)
│   │   ├── serviceWorkerRegistration.js # Registro do SW para PWA
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
└── README.md

```

## Pré-requisitos

- Node.js 20 ou superior
- npm
- Git
- Navegador web moderno
- SQLite para execução local ou MySQL para ambiente com banco remoto

## Executando localmente

Clone o repositório:

```bash
git clone https://github.com/SantosWN/CDP.git
cd CDP
```

### 1. Frontend

Na raiz do repositório:

```bash
npm install
npm run dev
```

O frontend será disponibilizado pelo Vite, normalmente em `http://localhost:5173`.

### 2. Backend

Em outro terminal:

```bash
cd projeto-cdp/backend
npm install
copy .env.example .env
npm run init-db
npm run dev
```

A API local será iniciada em `http://localhost:5000`.

Antes de executar em ambiente real, altere o valor de `JWT_SECRET` no arquivo `.env`. O segredo padrão do exemplo não deve ser reutilizado em produção.

## Configuração do ambiente

### Backend

Exemplo mínimo em `projeto-cdp/backend/.env`:

```dotenv
PORT=5000
NODE_ENV=development
JWT_SECRET=defina_um_segredo_forte
DB_DRIVER=sqlite
SQLITE_FILENAME=./database/cdp_local.db
```

Para usar MySQL:

```dotenv
DB_DRIVER=mysql
DB_HOST=localhost
DB_PORT=3306
DB_USER=usuario
DB_PASSWORD=senha
DB_NAME=cdp_db
JWT_SECRET=defina_um_segredo_forte
```

### Frontend

Opcionalmente, crie `projeto-cdp/frontend/.env.local`:

```dotenv
VITE_LOCAL_API_URL=http://localhost:5000/api
VITE_API_URL=https://seu-servico.onrender.com/api
```

## Scripts disponíveis

Na raiz do repositório:

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Inicia o frontend em modo de desenvolvimento |
| `npm run build` | Gera o build de produção do frontend |
| `npm run lint` | Executa o ESLint no frontend |
| `npm run preview` | Serve localmente o build de produção |

Dentro de `projeto-cdp/backend`:

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Inicia a API com Nodemon |
| `npm start` | Inicia a API em modo normal |
| `npm run init-db` | Inicializa as tabelas e categorias padrão |

## API

Principais endpoints:

| Método | Caminho | Uso |
| --- | --- | --- |
| `GET` | `/health` | Verifica disponibilidade e banco ativo |
| `POST` | `/api/auth/register` | Cadastro de usuário |
| `POST` | `/api/auth/login` | Login e emissão de JWT |
| `GET` | `/api/auth/me` | Dados do usuário autenticado |
| `GET` | `/api/categorias` | Categorias disponíveis |
| `GET` | `/api/movimentacoes` | Lista movimentações do usuário |
| `GET` | `/api/movimentacoes/resumo` | Retorna o resumo financeiro |
| `POST` | `/api/movimentacoes` | Cria uma movimentação |
| `PUT` | `/api/movimentacoes/:id` | Atualiza uma movimentação |
| `DELETE` | `/api/movimentacoes/:id` | Remove uma movimentação |
| `POST` | `/api/sync` | Sincroniza lançamentos pendentes |

As rotas protegidas exigem o cabeçalho `Authorization: Bearer <token>`.

## Banco de dados

- SQLite: banco local padrão definido por `DB_DRIVER=sqlite`
- MySQL: banco para produção definido por `DB_DRIVER=mysql`
- O valor monetário é armazenado em centavos na coluna `valor_centavos`
- Os lançamentos possuem `uuid_local` para evitar duplicação durante a sincronização
- A inicialização cria as tabelas necessárias e categorias padrão

Arquivos úteis:

- `projeto-cdp/database/schema-cdp.sql`
- `projeto-cdp/database/cdp_local.db`
- `projeto-cdp/database/init_db.py`
- `projeto-cdp/backend/scripts/initDb.js`
- `projeto-cdp/backend/config/database.js`

## Operação offline

No navegador, o frontend utiliza IndexedDB para manter categorias em cache e uma fila de lançamentos pendentes. Ao recuperar a conexão, a aplicação envia os itens pendentes à API. Cada item é identificado por UUID e removido da fila somente após sucesso ou confirmação de duplicidade pelo servidor.

## Documentação

- [Arquitetura](projeto-cdp/docs/Arquitetura/Arquitetura.md)
- [Mapa do banco de dados](projeto-cdp/docs/Arquitetura/Mapa-do-Banco-de-Dados-CDP.md)
- [Registros de decisões arquiteturais](projeto-cdp/docs/Arquitetura/ADR/ADR%20-%2000.%20Documento-de-ADRs.md)
- [Guia de backend e deploy](projeto-cdp/backend/Guia-do-Backend-e-Deploy-Render.md)
- [Requisitos funcionais](projeto-cdp/docs/RF/Requisitos%20Funcionais%28RF%29%20-%20CDP.md)
- [RF-06 — Resumo financeiro mensal](projeto-cdp/docs/RF/RF-06%20-%20Resumo%20financeiro%20mensal.md)
- [Requisitos não funcionais](projeto-cdp/docs/RNF/RNF%20-%2001.%20Seguran%C3%A7a%20%26%20Autentica%C3%A7%C3%A3o.md)
- [Casos de teste](projeto-cdp/docs/CT/)

## Equipe

- Gabriel Soares
- Roberte Douglas
- Washington Santos

**Orientador:** Robson B. Souza

**Instituição:** Escola do Futuro de Goiás Paulo Renato de Souza

**Curso:** Técnico de Ensino Médio de Desenvolvimento Web e Mobile
