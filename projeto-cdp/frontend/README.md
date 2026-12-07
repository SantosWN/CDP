# Frontend do CDP

Aplicação web do **Controle de Despesas Pessoal (CDP)**. O frontend oferece
autenticação e um painel para registrar e acompanhar receitas e despesas, com
suporte a lançamentos offline e sincronização com a API quando a conexão
retorna.

## Tecnologias

- **React 19** para construir a interface em componentes.
- **TypeScript 6** para tipagem estática da aplicação.
- **Vite 8** para desenvolvimento local e geração da build de produção.
- **CSS** para os estilos dos componentes e os ajustes para diferentes
  tamanhos de tela.
- **Fetch API** para comunicação REST com o backend.
- **IndexedDB** para guardar lançamentos pendentes e categorias em cache no
  navegador.
- **localStorage** para manter os dados da sessão e o token de autenticação.
- **ESLint** para análise estática e padronização do código.

## Requisitos

- Node.js e npm
- Backend do CDP disponível para autenticação e operações online

## Configuração e execução

No terminal, a partir desta pasta (`frontend`):

```bash
npm ci
```

Copie `.env.example` para `.env.local` e configure a URL base da API:

```dotenv
VITE_API_BASE_URL=http://localhost:5000/api
```

O valor deve incluir o prefixo `/api`. Para outro ambiente, use a URL base
correspondente, por exemplo `https://seu-servico.onrender.com/api`.

Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

O Vite informa no terminal o endereço local da aplicação. Para gerar e
visualizar a versão de produção:

```bash
npm run build
npm run preview
```

Para verificar o lint:

```bash
npm run lint
```

## Principais características

- **Acesso à conta:** cadastro e login pela API, com envio do token nas
  requisições autenticadas e opção para encerrar a sessão.
- **Resumo financeiro:** exibe saldo, total de receitas e total de despesas
  para o mês selecionado.
- **Filtro por mês:** permite escolher o período usado no resumo e no
  histórico.
- **Lançamentos:** formulário para registrar receitas e despesas com
  descrição, categoria, data e valor.
- **Distribuição de despesas:** apresenta os valores de despesas agrupados por
  categoria, com barras proporcionais.
- **Histórico:** lista os lançamentos do mês, identifica receitas e despesas e
  sinaliza itens que ainda aguardam sincronização.
- **Valores monetários consistentes:** formata valores em reais (`pt-BR`) e
  converte-os para centavos inteiros antes de enviá-los à API.
- **Uso offline:** permite enfileirar lançamentos quando a API não está
  acessível e tenta sincronizá-los quando a conexão volta. As categorias
  carregadas anteriormente ficam disponíveis em cache.
- **Interface responsiva:** os estilos se ajustam a telas menores, como
  dispositivos móveis.

O token e os dados básicos da sessão ficam no `localStorage`. O IndexedDB
armazena lançamentos pendentes e categorias em cache associados à conta
conectada. O acesso inicial (cadastro ou login) e o carregamento de dados
dependem do backend; o modo offline dá suporte ao registro e à sincronização
posterior de lançamentos, não à autenticação offline.

## Organização do código

```text
src/
├── components/  # Componentes e estilos da interface
├── dados/       # Dados estáticos, como categorias
├── logica/      # Regras de negócio e hooks de autenticação
└── services/    # Comunicação com a API, valores monetários e IndexedDB
```

## Scripts disponíveis

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento do Vite. |
| `npm run build` | Verifica os projetos TypeScript e cria a build de produção. |
| `npm run preview` | Serve localmente a build de produção. |
| `npm run lint` | Executa o ESLint. |
