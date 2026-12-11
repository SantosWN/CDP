# CDP

Sistema híbrido de controle de despesas pessoais, desenvolvido pela equipe do projeto para uso em navegadores web e dispositivos móveis por meio de uma Progressive Web App (PWA).

## 💡 Sobre o projeto

O **CDP (Controle De Despesas)** nasceu da necessidade de acompanhar melhor os gastos pessoais e familiares de forma simples e organizada.

Ao observar soluções existentes no mercado, nossa equipe identificou que muitas exigem downloads em lojas de aplicativos ou oferecem recursos complexos que nem sempre são utilizados no dia a dia. Por isso, definimos como proposta criar uma solução própria: **simples, direta, acessível e fácil de entender**.

### 🎯 Objetivo

Oferecer uma plataforma **leve, objetiva e clara** para que cada usuário possa visualizar rapidamente suas receitas, despesas e saldo financeiro mensal, sem processos desnecessariamente complexos.

### ✨ Funcionalidades

- **Saldo inicial:** registro do valor disponível no início do controle financeiro.
- **Receitas:** cadastro de entradas de dinheiro.
- **Despesas:** cadastro de saídas e gastos.
- **Categorias:** classificação dos lançamentos para facilitar a análise dos gastos.
- **Resumo mensal:** consulta de receitas, despesas e saldo de um período.
- **Filtro por mês:** seleção do mês que será apresentado no painel.
- **Histórico:** visualização e gerenciamento dos lançamentos cadastrados.
- **Acesso híbrido:** uso online com API e banco em nuvem, além de suporte offline local por meio do navegador.

### 🧭 Princípios

- **Simplicidade:** apresentar apenas recursos essenciais e úteis ao controle financeiro.
- **Clareza:** mostrar as informações de forma direta e compreensível.
- **Praticidade:** permitir o cadastro de entradas e saídas em poucos passos.
- **Segurança:** manter os dados financeiros isolados por usuário e proteger as informações de acesso.
- **Responsividade:** oferecer uma experiência consistente em computadores, tablets e celulares.
- **Resiliência:** permitir novos registros mesmo quando a conexão com a API estiver indisponível.

## 📄 Documento do TCC

TCC — CDP (Controle De Despesas)

Sistema Híbrido Web e Mobile Web (PWA) de Controle de Despesas Pessoais

Documento central de planejamento, desenvolvimento, acompanhamento e documentação do Trabalho de Conclusão de Curso. Organizado conforme a estrutura oficial e atualizado para contemplar a arquitetura híbrida (Online-First na nuvem Render e Fallback Offline local), com suporte a Web e Mobile Web (PWA).

| Informação | Descrição |
| --- | --- |
| Título do Projeto | CDP (Controle De Despesas) — Sistema Híbrido de Controle Financeiro |
| Integrantes | Gabriel Soares, Roberte Douglas e Washington Santos |
| Orientador | Robson B. Souza |
| Curso | Técnico de Ensino Médio de Desenvolvimento Web e Mobile |
| Instituição | Escola do Futuro de Goiás Paulo Renato de Souza |
| Ano | 2026 |
| Status | Em desenvolvimento — frontend, API e persistência híbrida implementados; testes e publicação em validação |
| Versão Documental | 3.1 (Arquitetura Híbrida Web/PWA, MySQL + SQLite, sem Docker/Android Studio) |

# Como Executar o Projeto

## Requisitos do Ambiente

• Node.js 20 ou superior e gerenciador de pacotes npm;

• Git para versionamento de código;

• Navegador web moderno (Chrome, Edge, Firefox, Safari) com suporte a PWA e IndexedDB.

## Execução Web & Mobile Web (PWA)

1. Clone o repositório e acesse a pasta criada pelo clone:

```bash
git clone https://github.com/SantosWN/CDP.git
cd CDP
```

2. Na raiz do repositório, instale as dependências do workspace frontend:

```bash
npm install
```

3. Inicie o frontend:

```bash
npm run dev
```

O frontend será iniciado pelo Vite, normalmente em `http://localhost:5173`.

4. Em outro terminal, configure e execute a API:

```bash
cd projeto-cdp/backend
npm install
copy .env.example .env
npm run init-db
npm run dev
```

A API local será iniciada em `http://localhost:5000` por padrão.

O frontend detecta o ambiente local e usa `http://localhost:5000/api` quando a API está disponível. Caso contrário, pode usar o serviço online configurado no código.

Para configurar URLs diferentes, crie um arquivo `.env.local` dentro de `projeto-cdp/frontend`:

```dotenv
VITE_LOCAL_API_URL=http://localhost:5000/api
VITE_API_URL=https://seu-servico.onrender.com/api
```

Build de produção Web/PWA:

```bash
npm run build
npm run preview
```

# 1. Apresentação do Projeto

## 1.1 Resumo

O CDP (Controle De Despesas) é um sistema de controle de finanças pessoais acessível por navegadores Web e dispositivos móveis via Mobile Web (PWA). Permite registrar receitas e despesas, classificar movimentações por categoria e acompanhar o saldo consolidado de um determinado período. A interface apresenta em destaque o saldo total, entradas, saídas, formulário de lançamento rápido, distribuição percentual/visual por categoria e histórico de movimentações com recursos de busca e filtros.

O sistema adota uma arquitetura híbrida online-first: a aplicação tenta prioritariamente comunicar-se com a API REST hospedada na nuvem no Render (integrada ao banco relacional MySQL). Em cenários de oscilação, conectividade limitada ou durante o desenvolvimento local sem conexão ativa, o sistema chaveia automaticamente para o modo offline local utilizando IndexedDB no cliente e banco SQLite local no backend, garantindo que o usuário continue registrando suas movimentações sem interrupções.

## 1.2 Problema

A falta de controle financeiro pessoal é um desafio recorrente na sociedade contemporânea. Grande parte das pessoas enfrenta dificuldades para acompanhar os pequenos gastos diários, compreender a distribuição dos seus rendimentos e manter um orçamento equilibrado. Adicionalmente, muitos aplicativos financeiros existentes exigem downloads pesados em lojas nativas, conexões ininterruptas à internet ou possuem interfaces complexas que desestimulam o uso diário.

## 1.3 Questão Norteadora

Como um sistema de controle financeiro pessoal acessível via Web e Mobile Web (PWA), alimentado por banco de dados relacional (MySQL/SQLite) e dotado de suporte a registros locais quando a API estiver indisponível, pode facilitar o registro, a consulta e o acompanhamento das despesas pessoais de forma ágil e segura?

## 1.4 Justificativa

• Social: Fornece um instrumento simples, gratuito e direto para que os cidadãos organizem suas finanças, identificando gargalos de despesas e promovendo a conscientização financeira.

• Tecnológica: Consolida a aplicação prática de tecnologias modernas do desenvolvimento de software, unindo React, Vite, PWA, Node.js, Express e persistência relacional com suporte híbrido (online/offline).

• Aplicação Prática: Permite acesso imediato em qualquer computador ou smartphone sem dependência de instalação em lojas nativas de aplicativos.

• Formação Profissional: Capacita a equipe de desenvolvimento em arquitetura cliente-servidor REST, estratégias de cache offline, tratamento de sincronização, segurança da informação e testes de software.

## 1.5 Objetivos

Objetivo Geral: Desenvolver um sistema de controle de despesas pessoais com acesso via Web e Mobile Web (PWA), contando com autenticação de usuários, registro e consulta de movimentações, resumos financeiros consolidados, persistência relacional (MySQL/SQLite) e operação híbrida com suporte a salvamento local offline.

Objetivos Específicos:

☑ Definir o problema, a proposta de valor e o levantamento de requisitos;

☑ Projetar a arquitetura cliente-servidor e a estratégia de sincronização híbrida;

☑ Implementar a interface responsiva e o dashboard financeiro em React;

☑ Desenvolver a API REST em Node.js e Express com autenticação de sessão e proteção de acesso;

☑ Modelar o banco de dados relacional para MySQL (produção no Render) e SQLite (desenvolvimento local);

☑ Configurar o manifesto PWA e o Service Worker para suporte a instalação e cache offline (IndexedDB);

☐ Executar a bateria de testes funcionais, de integração, responsividade e sincronização offline;

☐ Publicar a aplicação no Render e anexar as evidências técnicas de funcionamento no documento final.

# 2. Escopo da Aplicação

## 2.1 Descrição da Solução

O usuário realiza o cadastro e entra no sistema com e-mail e senha. No painel principal (dashboard), pode selecionar o período mensal desejado e registrar novos lançamentos definindo tipo (receita ou despesa), descrição, valor monetário, data e categoria. O sistema calcula automaticamente o saldo líquido, agrupa as despesas graficamente e oferece histórico filtrável com edição e exclusão. Toda a base de código frontend em React é única e atende tanto navegadores desktop quanto telas mobile.

## 2.2 Público-alvo

| Perfil | Descrição | Necessidades Principais |
| --- | --- | --- |
| Administrador Técnico | Mantém o sistema e a infraestrutura de deploy | Gerenciamento de variáveis de ambiente, deploys na nuvem no Render, backups e monitoramento. |
| Usuário Comum | Pessoa física que busca organizar suas finanças pessoais | Criar conta, registrar receitas e despesas rapidamente, consultar histórico e acessar no PC ou celular. |
| Avaliador / Orientador | Acompanha e valida o desenvolvimento do TCC | Avaliar o cumprimento dos requisitos, a arquitetura, a qualidade do código, a cobertura de testes e a publicação. |

## 2.3 Funcionalidades Previstas

| ID | Funcionalidade | Descrição | Prioridade |
| --- | --- | --- | --- |
| RF01 | Autenticação | Cadastro e login de usuários com verificação de credenciais e sessão. | Alta |
| RF02 | Cadastro de Lançamentos | Registrar receitas e despesas informando valor, data, descrição e categoria. | Alta |
| RF03 | Consulta de Movimentações | Listar movimentações cadastradas com suporte a paginação e filtros. | Alta |
| RF04 | Edição de Registros | Alterar dados de movimentações financeiras previamente cadastradas. | Média |
| RF05 | Exclusão de Registros | Remover movimentações financeiras do histórico do usuário. | Média |
| RF06 | Resumo Mensal | Exibir saldo consolidado, total de entradas e saídas do mês selecionado. | Alta |
| RF07 | Categorização | Classificar os lançamentos por categorias personalizadas ou padrão. | Média |
| RF08 | Pesquisa e Filtros | Buscar lançamentos por palavra-chave ou filtrar por intervalo de datas. | Média |
| RF09 | Responsividade | Interface adaptável para telas Desktop, Tablet e Mobile Web. | Alta |
| RF10 | Suporte a PWA | Permitir a instalação do sistema diretamente pela tela inicial do navegador. | Média |
| RF11 | Operação Offline | Armazenar lançamentos no IndexedDB local quando a API estiver inacessível. | Alta |
| RF12 | Sincronização Híbrida | Transmitir a fila de pendências locais para a API online no Render ao reconectar. | Alta |
| RF13 | Relatórios Financeiros | Apresentar estatísticas e gráficos de distribuição por categoria. | Média |

## 2.4 Limites do Projeto

• Incluído no Escopo: Aplicação Web responsiva, suporte a PWA (instalação via navegador), autenticação de usuários, CRUD completo de movimentações, resumos mensais, gráficos por categoria, API REST Node.js/Express, banco de dados MySQL no Render, banco SQLite local e fila de sincronização offline com IndexedDB.

• Fora do Escopo desta Versão: Integração bancária automática (Open Finance), processamento de pagamentos, aplicativos nativos compilados para Android/iOS via lojas (Google Play / App Store), conteinerização via Docker e sincronização offline bidirecional de relatórios complexos.

# 3. Fundamentação Teórica

## 3.1 Desenvolvimento Web e Arquitetura Cliente-Servidor

A arquitetura cliente-servidor estabelece uma divisão clara de responsabilidades: o frontend (cliente) é encarregado da apresentação visual e interação com o usuário, enquanto o backend (servidor) executa o processamento de regras de negócio e garante a persistência dos dados. A comunicação ocorre via protocolo HTTP/HTTPS utilizando o padrão REST (Representational State Transfer), no qual os recursos são manipulados através de verbos padronizados (GET, POST, PUT, DELETE).

## 3.2 Tecnologias Utilizadas

• Frontend Web e Mobile Web (PWA):   - React: Biblioteca JavaScript baseada em componentes para construção de interfaces dinâmicas e reativas;
  - Vite: Ferramenta de compilação de alta performance para desenvolvimento frontend moderno;
  - CSS3 & Bootstrap: Framework para estruturação de layouts fluidos e totalmente responsivos;
  - PWA (Progressive Web App): Recursos de Service Worker e Web App Manifest para instalação e cache;
  - IndexedDB: Banco de dados NoSQL embarcado no navegador para armazenamento local durante a operação offline.

• Backend e API REST:   - Node.js 20+: Ambiente de execução JavaScript no lado do servidor;
  - Express: Framework minimalista para roteamento de endpoints HTTP e middleware;
  - Proteção e Controle: Middleware para controle de acesso HTTP e segurança entre origens;
  - Segurança de Acesso: Algoritmo seguro para proteção de armazenamento de dados sensíveis e autenticação por token de sessão.

• Banco de Dados e Infraestrutura:   - MySQL: Banco de dados relacional robusto utilizado em produção na nuvem (Render);
  - SQLite: Banco de dados relacional leve em arquivo utilizado para desenvolvimento local e testes;
  - Render: Plataforma Cloud Application Hosting para implantação da API Node.js e banco de dados online;
  - Git & GitHub: Ferramentas de controle de versão e hospedagem de código-fonte.

## 3.3 Trabalhos Relacionados

O desenvolvimento de sistemas de gestão financeira pessoal tem sido objeto de diversos estudos e produtos de mercado. Plataformas comerciais oferecem relatórios avançados, porém frequentemente condicionam o uso a assinaturas pagas e conectividade constante. O CDP se diferencia ao focar na simplicidade de uso, gratuidade e capacidade de operação híbrida com sincronização offline.

## 3.4 Referências Bibliográficas Inicialmente Mapeadas

1. FLANAGAN, David. JavaScript: O Guia Definitivo. 7. ed. Porto Alegre: Bookman, 2021.

2. FREEMAN, Eric. Pense em React: Aprenda a criar aplicações reativas com React. São Paulo: Novatec, 2022.

3. SILVA, Maurício Samy. HTML5 e CSS3: Desenvolvendo aplicações web modernas. 3. ed. São Paulo: Novatec, 2020.

4. EXPRESS DOCUMENTATION. Fast, unopinionated, minimalist web framework for Node.js. Documentação Oficial. Acesso em: 2026.

# 4. Levantamento de Requisitos

## 4.1 Requisitos Funcionais (RF)

| ID | Requisito | Descrição | Critério de Aceitação |
| --- | --- | --- | --- |
| RF01 | Autenticação | Cadastro e login de usuários | Sistema aceita credenciais válidas, gera token de sessão e nega acesso a dados incorretos. |
| RF02 | Cadastro de Lançamentos | Criar registros de receitas e despesas | O lançamento é persistido no banco com valor, data, descrição e categoria válidos. |
| RF03 | Consulta de Registros | Listar movimentações cadastradas | O sistema exibe exclusivamente as movimentações pertencentes ao usuário logado. |
| RF04 | Edição de Registro | Alterar dados de movimentações | As alterações realizadas pelo usuário são salvas e refletidas no saldo total. |
| RF05 | Exclusão de Registro | Remover movimentação | O registro é removido do banco e o valor é abatido do resumo financeiro. |
| RF06 | Resumo Financeiro | Calcular saldos mensais | O painel calcula corretamente: Saldo = Total de Receitas - Total de Despesas. |
| RF07 | Filtro e Busca | Filtrar por período e palavra-chave | A busca retorna apenas as movimentações correspondentes ao termo digitado. |
| RF08 | Operação Offline | Guardar lançamentos localmente | Em falta de sinal, os lançamentos ficam salvos no IndexedDB sem erros. |
| RF09 | Sincronização | Enviar pendências offline ao reconectar | A fila local é transmitida para a API online no Render sem gerar duplicatas. |
| RF10 | Responsividade | Interface adaptável | A aplicação funciona perfeitamente em telas desktop, tablet e smartphones. |

## 4.2 Requisitos Não Funcionais (RNF)

Abaixo apresenta-se a especificação completa de cada Requisito Não Funcional, contendo Identificação, Descrição, User Story Relacionada e Critérios de Aceitação:

### • RNF01 — Segurança & Autenticação

Descrição: Garantir a proteção das credenciais dos usuários, a autenticação segura das sessões e o isolamento total dos dados financeiros entre diferentes contas.

User Story Relacionada: “Como usuário, quero criar uma conta e realizar login de forma segura para ter a garantia de que apenas eu poderei visualizar e gerenciar minhas movimentações financeiras.”

Critérios de Aceitação:

- As senhas nunca são salvas em texto puro; o backend aplica codificação com algoritmo seguro (custo mínimo 10).

- As requisições à API online (Render) exigem autenticação via token de sessão.

- Todos os endpoints da API validam a propriedade do registro (usuario_id).

### • RNF02 — Usabilidade & Interface

Descrição: Fornecer uma interface intuitiva, limpa e de fácil aprendizado, permitindo acompanhar o saldo financeiro e realizar lançamentos rapidamente.

User Story Relacionada: “Como usuário, quero visualizar rapidamente meu saldo atual, minhas receitas e minhas despesas em um painel claro para entender minha situação financeira sem complicação.”

Critérios de Aceitação:

- O dashboard exibe em destaque o Saldo Total, Receitas e Despesas do mês.

- O formulário de cadastro exige no máximo 5 campos essenciais.

- O histórico de movimentações oferece campo de busca por texto e filtro por período na mesma tela.

### • RNF03 — Responsividade

Descrição: Adaptar a interface do sistema dinamicamente para diferentes tamanhos de tela e dispositivos (Desktop, Tablet e Mobile Web).

User Story Relacionada: “Como usuário, quero utilizar o CDP tanto no computador de casa quanto no navegador do meu celular mantendo a mesma facilidade de uso.”

Critérios de Aceitação:

- A interface em React + Bootstrap ajusta seu layout de 320px até 4K sem rolagens horizontais.

- Botões e áreas tocáveis possuem dimensões mínimas de 44x44px em telas mobile.

- A mesma base de código frontend serve a navegação desktop e mobile web.

### • RNF04 — Desempenho & Otimização

Descrição: Assegurar tempos de resposta rápidos na API e carregamento ágil das telas e gráficos no cliente.

User Story Relacionada: “Como usuário, quero que o sistema carregue minhas movimentações e altere filtros de forma instantânea para não perder tempo.”

Critérios de Aceitação:

- Tempo médio de resposta da API no Render é inferior a 2 segundos em conexão estável.

- A navegação entre páginas e aplicação de filtros no cliente responde em menos de 300ms.

- As tabelas do banco relacional (MySQL/SQLite) possuem índices em usuario_id e data.

### • RNF05 — Operação Híbrida (Online / Offline)

Descrição: Priorizar a comunicação com a API online no Render e chavear automaticamente para armazenamento/backend local offline caso a conexão falhe.

User Story Relacionada: “Como usuário, quero continuar cadastrando minhas despesas mesmo quando estiver sem sinal de internet, para que o sistema salve tudo localmente e envie para a nuvem quando a conexão retornar.”

Critérios de Aceitação:

- O cliente tenta comunicar-se primariamente com a API online no Render.

- Ao detectar queda de sinal ou falha na API, os dados são salvos localmente no IndexedDB/SQLite local sem travar o aplicativo.

- Lançamentos offline ficam em fila e são sincronizados automaticamente na reconexão.

### • RNF06 — Manutenibilidade & Arquitetura

Descrição: Manter o código-fonte organizado de forma modular, com separação clara de responsabilidades entre frontend e backend.

User Story Relacionada: “Como desenvolvedor ou orientador do projeto, quero um código limpo e padronizado para facilitar correções, auditorias ou inclusão de novas funcionalidades.”

Critérios de Aceitação:

- Repositório mantém separação estrita entre frontend (frontend/src) e backend (backend/src).

- O banco de dados utiliza scripts de migração SQL (database/migrations) compatíveis com MySQL e SQLite.

- Configurações de conexão são gerenciadas exclusivamente via arquivo .env.

### • RNF07 — Integridade de Dados & Regras Financeiras

Descrição: Garantir a precisão dos cálculos financeiros, a validação de tipos e formatos de entrada e a integridade referencial dos dados.

User Story Relacionada: “Como usuário, quero ter certeza absoluta de que os valores monetários salvos não sofrerão erros de arredondamento ou distorções no cálculo do meu saldo.”

Critérios de Aceitação:

- Valores monetários são armazenados no banco como inteiros representando centavos (R$ 15,30 = 1530).

- Frontend e backend rejeitam valores negativos, nulos ou datas inválidas.

- Banco de dados aplica restrições de chave estrangeira (FK) entre usuários, categorias e movimentações.

### RNF08 — Portabilidade & PWA

Descrição: Garantir a execução do sistema em qualquer navegador web moderno e permitir a instalação como PWA em dispositivos móveis.

User Story Relacionada: “Como usuário, quero adicionar o CDP na tela inicial do meu celular como um aplicativo web para acessá-lo diretamente com um toque.”

Critérios de Aceitação:

O frontend possui manifesto PWA (manifest.json) e Service Worker configurados.

Navegadores móveis exibem o prompt de 'Adicionar à Tela Inicial'.

O projeto elimina dependências de frameworks nativos adicionais.

## 4.3 Regras de Negócio (RN)

| ID | Regra | Descrição |
| --- | --- | --- |
| RN01 | Valor Positivo | O valor numérico das movimentações deve ser estritamente maior que zero. |
| RN02 | Classificação de Tipo | A movimentação deve ser obrigatoriamente classificada como 'Receita' ou 'Despesa'. |
| RN03 | Propriedade dos Dados | Um usuário autenticado só pode visualizar, editar ou excluir suas próprias movimentações. |
| RN04 | Cálculo de Saldo | O Saldo Líquido é obtido pela fórmula: Saldo = Total de Receitas - Total de Despesas. |
| RN05 | Filtro de Período | Os resumos mensais consideram exclusivamente a data da movimentação financeira. |
| RN06 | Segurança de Senhas | As senhas de acesso nunca podem ser persistidas em texto puro. |
| RN07 | Fila Offline | Registros salvos sem conexão online devem receber o status 'Pendente' no IndexedDB. |
| RN08 | Tratamento de Sincronização | O processo de envio da fila offline deve verificar identificadores únicos para impedir duplicatas. |

## 4.4 Histórias de Usuário (User Stories)

• US01: Como usuário, quero criar uma conta com meu e-mail e senha para ter meu espaço financeiro individual.

• US02: Como usuário, quero registrar uma receita ou despesa rapidamente para manter meus lançamentos em dia.

• US03: Como usuário, quero consultar minhas movimentações filtradas por mês para planejar meus gastos futuros.

• US04: Como usuário, quero acessar o sistema pelo celular via PWA para registrar compras no momento em que ocorrem.

• US05: Como usuário, quero lançar despesas offline quando estiver sem internet para que o sistema sincronize automaticamente quando o sinal retornar.

# 5. Modelagem e Arquitetura

## 5.1 Arquitetura da Aplicação (Mapa de Engenharia Híbrida)

A arquitetura do CDP foi projetada sob o conceito de Aplicação Híbrida Cliente-Servidor com Suporte a Resiliência Offline. A interface em React compartilha a mesma lógica de negócio em todas as plataformas (Desktop, Tablet e Mobile Web PWA).

Abaixo é representado o Diagrama de Blocos da Arquitetura de Software do CDP:

==========================================================================================

CAMADA DE APRESENTAÇÃO (CLIENTE FRONTEND)

- Interface React + Vite + Bootstrap

- Executável em qualquer Navegador Web (Desktop, Tablet e Celular)

- PWA (Progressive Web App - Instalável via Browser na Tela Inicial)

==========================================================================================

|

+------------------------+------------------------+

| (Conexão Online Ativa)                          | (Sem Conexão / Falha API)
| --- |

v                                                 v

+------------------------------------+               +-----------------------------------+

|  API REST HTTPS (Nuvem no Render)  |               | Armazenamento Offline Local       |
| --- | --- | --- |
|  - Node.js 20+ + Express           |               | - IndexedDB (Navegador)           |
|  - Middleware Proteção & Sessão    |               | - Fila de Sincronização Pendente  |

+------------------------------------+               +-----------------------------------+

|                                                     |
| --- |

v                                                     | (Reconexão)

+------------------------------------+                                  |

|  Banco Relacional Online (Render)  | <--------------------------------+
| --- |
|  - MySQL (Produção em Nuvem)       |

+------------------------------------+

^

| (Desenvolvimento / Backend Local)
|  |

+------------------------------------+

|  Backend Local & Banco SQLite      |
| --- |
|  - Node.js + Express + SQLite      |

+------------------------------------+

==========================================================================================

## 5.2 Diagrama de Casos de Uso

• Ator Usuário: Realizar Cadastro, Autenticar-se (Login), Registrar Receita/Despesa, Consultar Movimentações, Filtrar Histórico, Editar Lançamento, Excluir Lançamento, Visualizar Dashboard, Salvar Lançamento Offline e Sincronizar Fila.

• Ator Administrador Técnico: Configurar Variáveis de Ambiente, Executar Migrações do Banco de Dados, Realizar Deploy no Render e Monitorar Disponibilidade.

## 5.3 Diagrama de Classes e Entidades

• Entidade Usuario: id (PK), nome, email (Unique), senha_protegida, criado_em.

• Entidade Categoria: id (PK), nome, tipo (receita/despesa), icone, cor.

• Entidade Movimentacao: id (PK), usuario_id (FK), categoria_id (FK), descricao, valor_centavos (int), data_movimentacao, tipo (receita/despesa), criado_em.

• Módulos Futuros Previstos: Conta (id, usuario_id, banco, saldo_inicial) e Meta (id, usuario_id, objetivo, valor_alvo).

## 5.4 Modelo Entidade-Relacionamento (MER)

O modelo relacional é mantido pelo script de migração SQL (database/migrations/001_initial_schema.sql). Um Usuário pode possuir N Movimentações (1:N). Uma Categoria pode estar vinculada a N Movimentações (1:N). As chaves estrangeiras garantem a integridade referencial dos registros.

## 5.5 Modelo Físico do Banco de Dados

• Armazenamento Monetário: Todos os valores numéricos são gravados na coluna valor_centavos como inteiros (ex: R$ 100,50 é armazenado como 10050), evitando imprecisões de ponto flutuante.

• Proteção de Senhas: A coluna de senha armazena a string criptografada com algoritmo seguro.

• Compatibilidade Relacional: As tabelas são modeladas de forma compatível com MySQL (nuvem no Render) e SQLite (desenvolvimento local).

## 5.6 Estrutura Atualizada do Projeto (Conforme anexo1.png)

A estrutura do repositório reflete a organização real do projeto em desenvolvimento:

CDP/

└── projeto-cdp/

├── docs/

│   └── RNF/

│       ├── Readme.md

│       ├── RNF - 01. Segurança & Autenticação.md

│       ├── RNF - 02. Usabilidade & Interface.md

│       ├── RNF - 03. Responsividade.md

│       ├── RNF - 04. Desempenho & Otimização.md

│       ├── RNF - 05. Operação Híbrida (Online-Offline).md

│       ├── RNF - 06. Manutenibilidade & Arquitetura.md

│       ├── RNF - 07. Integridade de Dados.md

│       └── RNF - 08. Portabilidade & PWA

├── src/

│   ├── App.css

│   ├── App.tsx

│   ├── index.css

│   └── main.tsx

├── .gitignore

├── eslint.config.js

├── index.html

├── package-lock.json

├── package.json

├── README.md

├── tsconfig.app.json

├── tsconfig.json

├── tsconfig.node.json

├── vite.config.ts

└── LICENSE

# 6. Desenvolvimento da Aplicação

## 6.1 Tecnologias e Ferramentas Mapeadas

| Tecnologia | Finalidade no Projeto |
| --- | --- |
| React + Vite | Construção da interface web reativa e compilação otimizada para produção. |
| CSS3 + Bootstrap | Estilização responsiva adaptável a telas desktop, tablet e smartphones. |
| PWA (Manifest / Service Worker) | Permite a instalação do app no navegador e o controle do cache offline. |
| IndexedDB | Persistência NoSQL local no navegador para armazenar lançamentos offline. |
| Node.js + Express | Construção da API REST responsável pelas regras de negócio e rotas. |
| Segurança / Sessão | Criptografia de senhas e autenticação de usuários via tokens seguros. |
| MySQL | Banco de dados relacional principal hospedado na nuvem (Render). |
| SQLite | Banco de dados relacional em arquivo para desenvolvimento local e ambiente de testes. |
| Git / GitHub / Render | Versionamento de código-fonte e hospedagem automática da API e do banco online. |

## 6.2 Interface do Usuário

A aplicação possui telas limpas e responsivas:

1. Tela de Login e Cadastro: Formulário de autenticação com validação de campos;

2. Dashboard Financeiro: Exibição dos cards de Saldo Total, Entradas e Saídas do mês;

3. Formulário de Lançamento: Inclusão rápida de receitas ou despesas com seletor de categoria;

4. Histórico com Busca e Edição: Tabela/lista de movimentações com filtros por período e botões de ação;

5. Indicador de Conexão: Badge visual informando o status 'Online' ou 'Offline (Modo Local)'.

## 6.3 Implementação do Backend

A API em Node.js/Express organiza-se em camadas: Roteamento (/routes), Controladores (/controllers), Serviços (/services) e Conexão de Banco (/database). O middleware de autenticação verifica o token de sessão em todas as rotas protegidas, garantindo a injeção do usuario_id no contexto de cada requisição SQL.

## 6.4 Implementação do Frontend

O frontend em React utiliza Context API para gerenciar o estado global de autenticação e conexão. A camada de serviço de API detecta automaticamente falhas de rede, redirecionando as chamadas para a biblioteca IndexedDB quando a API online não responde.

## 6.5 Banco de Dados Relacional

O esquema SQL é compartilhado entre MySQL (Render) e SQLite (local). As consultas utilizam parâmetros preparados para prevenir consultas mal formatadas.

# 7. Metodologia de Desenvolvimento

## 7.1 Abordagem Metodológica

Pesquisa aplicada e desenvolvimento experimental de software. A fundamentação teórica baseia-se em estudos sobre engenharia de software web, sistemas distribuídos híbridos, bancos de dados relacionais e usabilidade.

## 7.2 Processo de Desenvolvimento

1. Identificação do problema e definição da proposta de valor;

2. Levantamento e detalhamento de requisitos (RF, RNF e RN);

3. Modelagem de dados (MER) e projeto da arquitetura híbrida;

4. Prototipação e desenvolvimento da interface em React;

5. Construção da API REST Express, autenticação e banco MySQL/SQLite;

6. Implementação das rotinas PWA e suporte offline com IndexedDB;

7. Execução de testes de software e validação da sincronização;

8. Elaboração da documentação final e apresentação para a banca.

## 7.3 Organização das Atividades

| Etapa | Atividade | Responsável | Status |
| --- | --- | --- | --- |
| 1 | Pesquisa teórica e definição de escopo | Equipe | Concluído |
| 2 | Levantamento de Requisitos e Histórias de Usuário | Equipe | Concluído |
| 3 | Modelagem da Arquitetura Híbrida e Banco Relacional | Equipe | Concluído |
| 4 | Desenvolvimento da Interface Frontend React + Vite | Equipe | Em andamento |
| 5 | Desenvolvimento da API REST Express e Banco MySQL/SQLite | Equipe | Em andamento |
| 6 | Configuração PWA e Armazenamento Local IndexedDB | Equipe | Em andamento |
| 7 | Execução de Testes Funcionais e de Sincronização | Equipe | Pendente |
| 8 | Finalização da Documentação e Preparação da Banca | Todos | Em andamento |

# 8. Testes e Validação

## 8.1 Estratégia de Testes

A validação da qualidade do sistema abrange testes unitários nos utilitários de cálculo, testes de integração nos endpoints da API, testes de responsividade em navegadores e testes manuais de transição de conexão (online/offline).

## 8.2 Casos de Teste Mapeados

| ID | Cenário de Teste | Resultado Esperado | Status |
| --- | --- | --- | --- |
| CT01 | Login com credenciais válidas | Autenticação realizada com sucesso e token de sessão armazenado. | Pendente |
| CT02 | Login com senha incorreta | Acesso negado exibindo mensagem de erro amigável. | Pendente |
| CT03 | Cadastro de movimentação online | Lançamento salvo diretamente no MySQL no Render. | Pendente |
| CT04 | Cadastro de movimentação offline | Lançamento salvo no IndexedDB local com aviso de pendência. | Pendente |
| CT05 | Reconexão após uso offline | Fila local é enviada à API no Render sem duplicações. | Pendente |
| CT06 | Navegação em celular (Mobile Web) | Interface ajusta layout sem rolagens quebradas. | Pendente |
| CT07 | Instalação PWA | Navegador permite adicionar atalho à tela inicial. | Pendente |

## 8.3 Evidências e Resultados da Validação

As capturas de tela e relatórios de execução de testes serão anexados nesta seção durante a fase final de homologação do projeto.

# 9. Resultados e Discussão

## 9.1 Resultados Alcançados

Até a presente versão, a equipe estabeleceu a base completa do frontend React com Vite, definiu o modelo relacional de banco de dados e estruturou os requisitos não funcionais. A arquitetura híbrida garante independência de ferramentas adicionais de suporte ou empacotamento nativo.

## 9.2 Comparação entre Objetivos e Resultados

| Objetivo | Resultado Esperado | Situação Atual |
| --- | --- | --- |
| Interface Web | Dashboard e CRUD de movimentações | Implementado no frontend React; em fase de ajuste. |
| Mobile Web / PWA | Acesso fluido em smartphones e instalação | Manifesto e Service Worker configurados. |
| Banco de Dados | Persistência relacional central e local | Modelagem pronta para MySQL (Render) e SQLite (local). |
| Modo Offline | Salvamento local e sincronização | Estrutura IndexedDB criada no cliente. |

## 9.3 Dificuldades Encontradas e Contribuições

• Dificuldades: Tratamento de concorrência e prevenção de registros duplicados durante a reconexão automática da fila offline.

• Contribuições: Fornece um modelo prático de arquitetura web híbrida simplificada, acessível a qualquer usuário de navegador sem necessidade de downloads em lojas de aplicativos.

# 10. Considerações Finais

## 10.1 Conclusão

O projeto CDP (Controle De Despesas) demonstra a viabilidade de um sistema de controle financeiro moderno, leve e seguro. Ao unir React, Node.js, banco relacional e PWA, o sistema atende às necessidades essenciais de organização financeira pessoal com alta usabilidade.

## 10.2 Limitações

Operações de relatórios complexos e redefinição de conta dependem da conectividade online com a API REST no Render.

## 10.3 Trabalhos Futuros

• Implementação de gráficos avançados de projeção orçamentária;

• Notificações push via PWA para lembrete de vencimento de contas;

• Recurso de exportação de dados em formatos CSV e PDF.

# 11. Referências Bibliográficas

• REACT DOCUMENTATION. A JavaScript library for building user interfaces. Documentação Oficial React. Acesso em: 2026.

• VITE BUILD TOOL. Next Generation Frontend Tooling. Documentação Oficial Vite. Acesso em: 2026.

• NODE.JS DOCUMENTATION. Node.js v24 LTS Runtime Environment. Documentação Oficial Node.js. Acesso em: 2026.

• EXPRESS JS. Fast, unopinionated, minimalist web framework for Node.js. Documentação Oficial Express. Acesso em: 2026.

• MYSQL DOCUMENTATION. MySQL 8.0 Reference Manual. Documentação Oficial MySQL. Acesso em: 2026.

• SQLITE DOCUMENTATION. SQLite Documentation. Documentação Oficial SQLite. Acesso em: 2026.

• MDN WEB DOCS. Progressive Web Apps (PWAs) & IndexedDB API. Documentação MDN. Acesso em: 2026.

# 12. Apresentação para a Banca

## 12.1 Estrutura Sugerida de Slides

| Slide | Conteúdo Abordado | Tempo Estimado |
| --- | --- | --- |
| 01 | Capa e identificação do projeto CDP | 30 seg |
| 02 | Contextualização e Problema financeiro | 1 min |
| 03 | Justificativa e Proposta de valor | 1 min |
| 04 | Objetivos do Projeto | 1 min |
| 05 | Fundamentação Teórica (React, Node, PWA) | 1 min 30 seg |
| 06 | Metodologia de Desenvolvimento | 1 min |
| 07 | Levantamento de Requisitos (RF e RNF) | 1 min |
| 08 | Arquitetura Híbrida (Online/Offline) & Banco MySQL/SQLite | 1 min 30 seg |
| 09 | Estrutura do Repositório e Padrão de Código | 1 min |
| 10 | Demonstração da Aplicação Web e Mobile Web | 2 min |
| 11 | Demonstração do Funcionamento Offline e Sincronização | 1 min 30 seg |
| 12 | Estratégia de Testes e Validação | 1 min |
| 13 | Resultados Alcançados e Comparativo | 1 min |
| 14 | Considerações Finais e Trabalhos Futuros | 1 min |
| 15 | Agradecimentos e Abertura para Perguntas | 30 seg |

## 12.2 Roteiro da Demonstração Prática

1. Apresentar o login e cadastro de usuário com validação;

2. Demonstrar a navegação no Dashboard (saldo, receitas e despesas);

3. Realizar um novo lançamento financeiro e observar a atualização do saldo;

4. Filtrar o histórico por período e realizar busca por palavra-chave;

5. Simular a perda de conexão (Modo Offline), cadastrar um lançamento no IndexedDB e demonstrar a sincronização automática ao reconectar.

## 12.3 Perguntas Prováveis da Banca e Respostas

Q1: Por que escolher a arquitetura híbrida com Render, MySQL e SQLite local? Resposta: Essa abordagem oferece o melhor dos dois mundos: garante um banco de dados de produção robusto em nuvem (MySQL no Render) e permite o desenvolvimento local rápido (SQLite), mantendo a capacidade do usuário continuar operando offline através do IndexedDB no navegador.

Q2: Como o sistema previne a duplicidade de lançamentos salvos offline? Resposta: Cada lançamento gerado offline recebe um identificador único temporário (UUID) no IndexedDB. Durante a sincronização com a API, o backend verifica se aquele UUID já foi processado antes de realizar a inserção no MySQL.

# 13. Checklist Geral do TCC

☑ Tema, problema, justificativa e objetivos definidos;

☑ Escopo do projeto ajustado para Web e Mobile Web (PWA);

☑ Requisitos Funcionais e Não Funcionais totalmente especificados;

☑ Arquitetura Híbrida e modelagem relacional (MySQL/SQLite) concluídas;

☑ Estrutura do repositório alinhada com o projeto real (anexo1.png);

☐ Testes de software e evidências de sincronização anexadas;

☐ Deploy final no Render e entrega da documentação concluída.

# 14. Histórico de Atualizações

| Versão | Data | Responsável | Descrição das Alterações |
| --- | --- | --- | --- |
| 1.0 | 2026 | Equipe | Estrutura inicial do documento de planejamento. |
| 1.1 | 03/12/2026 | Equipe | Organização da primeira versão do projeto FinançasOne. |
| 2.0 | 03/12/2026 | Equipe | Inclusão de cenários com Capacitor e PostgreSQL. |
| 3.0 | 04/12/2026 | Equipe | Revisão geral: alteração para CDP (Controle De Despesas), remoção de Android/Capacitor/Docker/PostgreSQL, atualização para arquitetura híbrida (MySQL + SQLite) e alinhamento com anexo1.png. |
| 3.1 | 11/12/2026 | Equipe | Atualização da documentação do repositório com requisitos, comandos reais de execução e variáveis de ambiente atuais. |

# 15. Observações do Orientador

| Data | Orientação Técnica | Providência Adotada | Status |
| --- | --- | --- | --- |
| 04/12/2026 | Ajustar documentação para o escopo real do projeto (Web/PWA híbrido). | Removidas referências a Android/Docker e incluídos RNFs com critérios de aceitação. | Concluído |

## 📚 Glossário completo do projeto

Esta seção explica os termos, componentes, conceitos e convenções usados em todo o projeto. Ela complementa o conteúdo acima e não altera a descrição original do CDP.

### Visão geral

| Termo | Definição no projeto |
| :--- | :--- |
| **CDP** | Controle De Despesas, sistema híbrido para registrar receitas e despesas pessoais e acompanhar o resultado financeiro mensal. |
| **Usuário** | Pessoa autenticada cujo histórico, categorias, contas e dados são separados dos demais usuários. |
| **Sessão** | Estado de autenticação mantido entre o login e o logout. O frontend salva o token JWT em `localStorage`. |
| **Aplicação híbrida** | Aplicação composta por frontend web, API REST e bancos de dados que pode trabalhar online e continuar registrando dados localmente quando a conexão falha. |
| **Online-first** | Estratégia preferencial de comunicação com a API; o sistema tenta o servidor primeiro e usa o armazenamento local como fallback. |
| **MVP** | Versão mínima viável que contém os recursos essenciais para autenticar usuários, lançar receitas e despesas, consultar históricos e funcionar parcialmente offline. |
| **Dashboard** | Painel principal que concentra saldo, receitas, despesas, novo lançamento, distribuição por categoria e histórico do período. |
| **Período mensal** | Mês selecionado no cabeçalho para filtrar os lançamentos e recalcular os totais. |

### Arquitetura e plataformas

| Termo | Definição no projeto |
| :--- | :--- |
| **Frontend** | Interface React responsiva localizada em `projeto-cdp/frontend/src`. |
| **Backend** | API Node.js com Express localizada em `projeto-cdp/backend`. |
| **API REST** | Interface HTTP baseada em recursos e métodos GET, POST, PUT e DELETE para comunicação entre frontend e backend. |
| **Endpoint** | URL específica da API que representa uma operação, como `/api/auth/login` ou `/api/movimentacoes`. |
| **Servidor** | Processo Node.js iniciado por `backend/server.js`, que configura middlewares, rotas, banco e porta HTTP. |
| **Health check** | Verificação disponível em `GET /api/health`, utilizada para informar status online, versão, ambiente e driver de banco ativo. |
| **CORS** | Middleware que controla quais origens web podem acessar a API. |
| **Middleware** | Função intermediária executada antes de uma rota ou do resultado final, como autenticação, parsing de JSON e tratamento de erros. |
| **Mobile Web** | Versão do site responsiva para navegadores de smartphones, sem APK ou aplicativo nativo obrigatório. |
| **PWA** | Progressive Web App; conceito de aplicação web instalável e preparada para uso semelhante ao de um aplicativo. |
| **Service Worker** | Recurso de navegador que pode executar scripts em segundo plano e gerenciar cache e eventos de rede em uma PWA. |
| **Manifest PWA** | Arquivo ou configuração de metadados que define nome, ícones e modo de apresentação do aplicativo instalado. |
| **Android/iOS nativo** | Empacotamento específico das lojas móveis. Está fora do escopo desta versão; Android Studio e Capacitor não são usados. |
| **Docker** | Tecnologia de conteinerização. Não faz parte da arquitetura atual e não é necessária para os scripts de desenvolvimento descritos no projeto. |
| **Render** | Plataforma de hospedagem em nuvem onde a API e o banco de produção podem ser implantados. |

### Tecnologias e ferramentas

| Termo | Definição no projeto |
| :--- | :--- |
| **React** | Biblioteca usada para construir a interface por meio de componentes e estados reativos. |
| **React 19** | Versão principal do React declarada nas dependências do frontend. |
| **TypeScript** | Linguagem tipada usada no frontend para definir componentes, serviços, estados e estruturas de dados. |
| **TSX** | Sintaxe TypeScript para componentes React que combina markup e código. |
| **Vite** | Ferramenta de desenvolvimento e build usada pelo frontend. |
| **ESLint** | Ferramenta de análise estática usada para encontrar problemas de estilo e código no frontend. |
| **Node.js** | Ambiente de execução JavaScript usado pelo backend. |
| **Express** | Framework Node.js usado para definir servidor HTTP, middleware e rotas REST. |
| **Nodemon** | Utilitário de desenvolvimento que reinicia o backend automaticamente após alterações dos arquivos. |
| **dotenv** | Biblioteca que carrega variáveis de ambiente a partir de arquivos `.env`. |
| **Bootstrap** | Framework de interface previsto para a responsividade; o projeto atual também utiliza CSS próprio em `frontend/src` e classes/componentes React. |
| **npm** | Gerenciador de pacotes e scripts utilizado para instalar dependências e executar projetos Node.js. |
| **package.json** | Manifesto de dependências e scripts de cada pacote Node.js ou frontend. |
| **package-lock.json** | Registro de versões exatas das dependências instaladas, garantindo maior reprodutibilidade. |
| **VITE_LOCAL_API_URL** | Variável usada pelo frontend para informar o endereço da API local. O padrão é `http://localhost:5000/api`. |
| **VITE_API_URL** | Variável usada pelo frontend para informar o endereço da API online. |

### Autenticação e segurança

| Termo | Definição no projeto |
| :--- | :--- |
| **Cadastro** | Criação de um usuário com nome, e-mail e senha. |
| **Login** | Envio das credenciais para validar o usuário e iniciar a sessão. |
| **Logout** | Encerramento da sessão no frontend e remoção do estado/token autenticado. |
| **E-mail** | Identificador único usado para login e associado ao usuário no banco. |
| **Senha** | Credencial que o usuário envia durante cadastro e autenticação. |
| **Hash** | Resultado criptográfico irreversible usado para não guardar a senha original em texto puro. |
| **bcrypt** | Biblioteca utilizada para gerar e validar hashes de senha. |
| **JWT** | JSON Web Token; credencial assinada usada pelo backend para identificar o usuário autenticado nas requisições protegidas. |
| **Authorization Bearer** | Cabeçalho HTTP usado pela API com o formato `Authorization: Bearer <token>`. |
| **JWT_SECRET** | Chave configurada no ambiente do backend usada para assinar e validar tokens JWT. |
| **authMiddleware** | Middleware que exige e valida o token antes de permitir acesso às rotas protegidas. |
| **Isolamento por usuário** | Regra que impede um usuário autenticado de consultar ou alterar dados pertencentes a outra conta. |
| **usuario_id** | Identificador do proprietário usado como chave estrangeira em categorias, movimentações, contas e metas. |
| **CORS** | Controle de origens de chamadas HTTP aplicado globalmente pelo backend. |

### Conceitos financeiros

| Termo | Definição no projeto |
| :--- | :--- |
| **Movimentação** | Registro financeiro com descrição, valor, tipo, categoria e data. |
| **Receita** | Entrada de dinheiro. Exemplo: salário, venda ou devolução recebida. |
| **Despesa** | Saída de dinheiro. Exemplo: alimentação, transporte ou moradia. |
| **Lançamento** | Ação de cadastrar uma nova receita ou despesa no sistema. |
| **Descrição** | Texto que identifica o motivo da movimentação, como “Supermercado”. |
| **Categoria** | Classificação visual e financeira da movimentação, como Alimentação ou Transporte. |
| **Categoria padrão** | Categoria global criada pelo sistema e disponível sem vínculo com um usuário específico. |
| **Categoria personalizada** | Categoria criada por um usuário e associada ao seu `usuario_id`. |
| **Saldo** | Diferença entre receitas e despesas em um período. Fórmula: `Saldo = Receitas - Despesas`. |
| **Saldo inicial** | Valor de partida informado para representar o dinheiro disponível no início do controle ou de uma conta. |
| **Saldo líquido** | Mesmo conceito do saldo: total positivo ou negativo após considerar todas as movimentações do período. |
| **Resumo mensal** | Consolidado de receitas, despesas e saldo calculado para o mês selecionado. |
| **Distribuição de despesas** | Agrupamento das despesas por categoria usado para mostrar participação percentual ou visual do gasto. |
| **Histórico** | Lista das movimentações registradas ou pendentes de sincronização. |
| **Filtro por mês** | Seleção do período usada para ocultar lançamentos de outros meses nos cálculos e na lista. |
| **Valor positivo** | Regra segundo a qual uma movimentação deve possuir valor maior que zero. |
| **Centavos** | Unidade monetária inteira usada internamente pelo CDP para evitar arredondamento de ponto flutuante. |
| **valor_centavos** | Campo inteiro que representa o valor monetário multiplicado por cem; por exemplo, R$ 15,30 é armazenado como `1530`. |
| **Conta** | Instituição financeira ou carteira que pode possuir nome, tipo e saldo inicial. |
| **Carteira** | Conta física ou meio usado para guardar dinheiro sem vínculo obrigatório com uma instituição bancária. |
| **Meta** | Objetivo financeiro com valor-alvo, progresso atual e data limite opcionais. |

### Banco de dados

| Termo | Definição no projeto |
| :--- | :--- |
| **Banco relacional** | Banco organizado em tabelas, registros, chaves primárias e chaves estrangeiras. |
| **MySQL** | Banco relacional utilizado em produção na nuvem do projeto. |
| **SQLite** | Banco relacional local utilizado no desenvolvimento e no fallback do backend. |
| **CDP Driver** | Seletor definido por `DB_DRIVER`; aceita `sqlite` ou `mysql`, com SQLite como padrão. |
| **SQL** | Linguagem usada para criar tabelas e consultar ou alterar dados. |
| **DDL** | Data Definition Language; instruções SQL utilizadas para definir tabelas, índices e relacionamentos. |
| **Chave primária** | Campo que identifica exclusivamente cada registro de uma tabela, geralmente `id`. |
| **Chave estrangeira** | Campo que referencia o registro de outra tabela e mantém integridade referencial. |
| **Índice** | Estrutura que acelera consultas, como os índices por usuário e data das movimentações. |
| **Migração** | Alteração versionada no esquema do banco. |
| **Schema** | Estrutura das tabelas e regras definidas no banco de dados. |
| **initDb.js** | Script Node.js que cria as tabelas do banco selecionado e popula categorias padrão. |
| **init_db.py** | Script Python alternativo/documentado para inicializar o banco SQLite local. |
| **cdp_local.db** | Arquivo SQLite local padrão do projeto. |
| **schema-cdp.sql** | Arquivo SQL com o modelo das tabelas e índices do CDP. |
| **MySQL pool** | Conjunto gerenciado de conexões reutilizadas pela API ao acessar o MySQL em produção. |
| **ON DELETE CASCADE** | Regra que remove registros dependentes quando o usuário relacionado é excluído. |
| **ON DELETE RESTRICT** | Regra que impede excluir uma categoria enquanto houver movimentações vinculadas a ela. |

### Estrutura das tabelas

| Entidade | Significado |
| :--- | :--- |
| **usuarios** | Armazena `id`, nome, e-mail, hash da senha e datas de criação/atualização. |
| **categorias** | Armazena categorias globais ou específicas de um usuário, com nome, tipo, ícone e cor. |
| **movimentacoes** | Armazena receitas e despesas com usuário, categoria, descrição, valor em centavos, data e sincronização. |
| **contas** | Armazena contas ou carteiras dos usuários e seus saldos iniciais em centavos. |
| **metas** | Armazena objetivos financeiros, valor-alvo, progresso e data limite. |

### Endpoints da API

| Método e caminho | Uso |
| :--- | :--- |
| `GET /api/health` | Verifica a disponibilidade e informa o estado básico do backend. |
| `POST /api/auth/register` | Cadastra um usuário e cria o hash da senha. |
| `POST /api/auth/login` | Autentica e retorna o usuário e o token JWT. |
| `GET /api/auth/me` | Retorna os dados do usuário associado ao token enviado. |
| `GET /api/movimentacoes` | Lista movimentações do usuário autenticado. |
| `GET /api/movimentacoes/resumo` | Retorna o resumo financeiro das movimentações. |
| `POST /api/movimentacoes` | Cria uma movimentação. |
| `PUT /api/movimentacoes/:id` | Atualiza uma movimentação pertencente ao usuário autenticado. |
| `DELETE /api/movimentacoes/:id` | Remove uma movimentação pertencente ao usuário autenticado. |
| `GET /api/categorias` | Lista categorias disponíveis ao usuário. |
| `POST /api/categorias` | Cria uma categoria personalizada. |
| `POST /api/sync` | Envia uma lista de movimentações pendentes para sincronização. |

As rotas `/api/movimentacoes`, `/api/categorias` e `/api/sync` são protegidas por `authMiddleware`. O mesmo usuário que autenticou a solicitação deve ser o proprietário dos dados manipulados.

### Sincronização offline

| Termo | Definição no projeto |
| :--- | :--- |
| **IndexedDB** | Banco de dados local embutido no navegador utilizado para guardar lançamentos pendentes e categorias em cache. |
| **cdp-offline** | Nome da base IndexedDB criada pelo frontend. |
| **Object store** | Estrutura semelhante a uma tabela dentro do IndexedDB. O projeto usa `pending` e `categories`. |
| **Fila offline** | Conjunto de lançamentos mantidos no navegador enquanto a API não está acessível. |
| **Pendente** | Estado de movimentação criada offline e ainda não confirmada pelo servidor. |
| **Sincronizado** | Estado de movimentação que já foi enviada e aceita pela API. |
| **UUID** | Identificador único universal usado para distinguir cada movimentação criada no cliente. |
| **uuid_local** | UUID da movimentação criado no frontend e salvo no IndexedDB e na coluna correspondente do banco. |
| **Idempotência** | Propriedade que impede o mesmo registro offline de ser inserido duas vezes no servidor. |
| **duplicado_ignorado** | Resultado da sincronização quando o backend encontra o mesmo `uuid_local` e não cria outro registro. |
| **Reconexão** | Evento `online` do navegador que dispara uma nova tentativa de sincronização da fila. |
| **Falha de rede** | Erro considerado como indisponibilidade da API ou ausência de conexão; nesse caso, o frontend tenta guardar o lançamento localmente. |
| **Cache de categorias** | Copia das categorias obtidas da API usada no navegador quando a conexão ou o servidor não estão disponíveis. |
| **Sincronização em lote** | Envio de vários itens pendentes em uma única chamada POST para `/api/sync`. |
| **Remoção da fila** | Após sucesso ou confirmação de duplicidade, o item é excluído da base IndexedDB local. |

### Frontend: componentes e lógica

| Termo | Definição no projeto |
| :--- | :--- |
| **App** | Componente raiz que integra autenticação, estado global da tela, lançamentos, filtros e sincronização. |
| **Header** | Componente superior que apresenta o filtro mensal e a ação de sair da conta. |
| **Login** | Tela de cadastro e login usada antes da autenticação. |
| **NovoLancamento** | Formulário usado para informar tipo, categoria, descrição, valor e data. |
| **Saldo** | Cartão visual que apresenta o saldo calculado do período. |
| **Receita** | Cartão visual que apresenta o total de entradas do período. |
| **Despesa** | Cartão visual que apresenta o total de saídas do período. |
| **HistoricoLancamentos** | Componente que lista as movimentações do período filtrado e indica itens pendentes. |
| **DistribuicaoDespesas** | Componente que apresenta o valor e a participação das despesas por categoria. |
| **Footer** | Rodapé compartilhado pelas telas autenticadas. |
| **useAuthSession** | Hook React responsável por recuperar e manter o estado da sessão atual. |
| **useLogin** | Hook React que controla alternância entre cadastro/login e envio dos formulários. |
| **transacoes** | Módulo de tipos e regras que filtra lançamentos por mês e soma receitas e despesas. |
| **saldo** | Módulo que calcula `receitas - despesas`. |
| **distribuicao-despesas** | Módulo que agrupa os gastos por categoria. |
| **money** | Serviço que converte valores exibidos pelo usuário em centavos e formatá-los em moeda brasileira. |
| **api** | Serviço central que monta URLs, envia token JWT e interpreta erros HTTP. |
| **auth** | Serviço responsável por login, registro, armazenamento da sessão e recuperação do usuário. |
| **movimentacoes** | Serviço que consulta, cria e exclui lançamentos e categorias e inicia a sincronização. |
| **offlineDb** | Serviço TypeScript que abre, lê e altera os dados persistidos no IndexedDB. |
| **Hook** | Função React baseada em `useState`, `useEffect` ou outra API React que encapsula lógica reutilizável. |
| **State** | Estado reativo local de um componente React. |
| **Props** | Dados enviados pelo componente pai para seus componentes filhos. |

### Backend: módulos e responsabilidades

| Termo | Definição no projeto |
| :--- | :--- |
| **authController** | Controlador que implementa registro, login e consulta do usuário autenticado. |
| **categoriaController** | Controlador que lista e cria categorias. |
| **movimentacaoController** | Controlador que lista, resume, cria, atualiza e exclui movimentações. |
| **syncController** | Controlador que recebe a fila offline e aplica idempotência por `uuid_local`. |
| **authRoutes** | Conjunto de rotas públicas e protegidas relacionadas à autenticação. |
| **categoriaRoutes** | Conjunto de rotas protegidas relacionadas a categorias. |
| **movimentacaoRoutes** | Conjunto de rotas protegidas relacionadas a movimentações. |
| **syncRoutes** | Conjunto protegido para transmissão da fila offline. |
| **Controller** | Camada que implementa a regra da operação HTTP e usa o banco ou utilidades. |
| **Route** | Associação entre método HTTP, caminho e função controladora. |
| **jwt.js** | Utilidade backend responsável por gerar e verificar tokens. |
| **database.js** | Camada que seleciona SQLite/MySQL, abre conexões e executa consultas. |
| **scripts/initDb.js** | Inicialização automática das tabelas e categorias padrão pelo backend. |
| **Health check** | Endpoint usado pela hospedagem para confirmar que o processo está respondendo. |
| **404** | Resposta da API quando o caminho solicitado não corresponde a nenhuma rota. |
| **500** | Resposta geral para erro interno não tratado pelo backend. |

### Requisitos e documentação

| Termo | Definição no projeto |
| :--- | :--- |
| **RF** | Requisito Funcional; descreve uma capacidade que o sistema deve executar. |
| **RNF** | Requisito Não Funcional; descreve qualidade, desempenho, segurança, portabilidade ou operação. |
| **RN** | Regra de Negócio; estabelece uma condição obrigatória do domínio financeiro ou da segurança. |
| **User Story** | História escrita da perspectiva do usuário, contendo desejo e benefício. |
| **MoSCoW** | Método de priorização: `Must`, `Should`, `Could` e `Won't`. |
| **Must have** | Recurso essencial para o MVP. |
| **Should have** | Recurso importante, mas não indispensável para a primeira entrega mínima. |
| **Could have** | Recurso desejável que pode entrar se houver tempo e capacidade. |
| **Won't have** | Recurso explicitamente fora do escopo desta versão. |
| **DoD** | Definition of Done ou Definição de Pronto; critérios objetivos para considerar uma tarefa concluída. |
| **Critério de aceitação** | Condição mensurável usada para decidir se um requisito foi implementado corretamente. |
| **Matriz de rastreabilidade** | Relação entre requisitos, módulos, arquivos e formas de validação. |
| **ADR** | Architecture Decision Record; documento que registra uma decisão arquitetural relevante e seu contexto. |
| **Arquitetura híbrida** | Combinação entre operação online, armazenamento local e sincronização posterior. |

### Estrutura de pastas

| Caminho | Conteúdo |
| :--- | :--- |
| `projeto-cdp/frontend/` | Aplicação React, Vite e seus serviços. |
| `projeto-cdp/frontend/src/components/` | Componentes visuais de dashboard, login, lançamentos e histórico. |
| `projeto-cdp/frontend/src/logica/` | Hooks e cálculos puros usados pela interface. |
| `projeto-cdp/frontend/src/services/` | Comunicação HTTP, autenticação, moeda, movimentações e IndexedDB. |
| `projeto-cdp/backend/` | API Node.js/Express. |
| `projeto-cdp/backend/routes/` | Definição dos caminhos HTTP. |
| `projeto-cdp/backend/controllers/` | Implementação das operações de cada recurso. |
| `projeto-cdp/backend/middlewares/` | Intermediários aplicados às requisições. |
| `projeto-cdp/backend/config/` | Configuração de banco de dados e ambiente. |
| `projeto-cdp/backend/scripts/` | Scripts auxiliares de inicialização e manutenção. |
| `projeto-cdp/database/` | Banco SQLite, schema SQL e documentação do modelo de dados. |
| `projeto-cdp/docs/` | Arquitetura, requisitos, RNF, regras de negócio e resultados. |
| `projeto-cdp/docs/Arquitetura/ADR/` | Decisões arquiteturais numeradas do projeto. |
| `projeto-cdp/dist/` | Artefato de build gerado pelo frontend na raiz do projeto. |
| `projeto-cdp/frontend/dist/` | Artefato de build gerado pelo frontend em seu próprio diretório. |

### Ambiente e execução

| Comando | Finalidade |
| :--- | :--- |
| `npm install` | Na raiz do repositório, instala as dependências do workspace frontend. |
| `npm run dev` | Na raiz do repositório, inicia o servidor Vite do frontend. |
| `npm run build` ou `npm run build:web` | Na raiz do repositório, verifica os projetos TypeScript e gera o bundle do frontend. |
| `npm run lint` | Na raiz do repositório, executa o ESLint do frontend. |
| `npm run preview` | Na raiz do repositório, serve localmente o build do frontend produzido pelo Vite. |
| `npm run dev` em `backend` | Inicia a API com Nodemon e reinicializa após alterações. |
| `npm start` em `backend` | Inicia a API diretamente com Node.js. |
| `npm run init-db` em `backend` | Executa `scripts/initDb.js` para criar tabelas e categorias padrão. |

Variáveis relevantes:

| Variável | Uso |
| :--- | :--- |
| `PORT` | Porta HTTP do backend; padrão `5000`. |
| `NODE_ENV` | Ambiente de execução, como `development` ou `production`. |
| `JWT_SECRET` | Chave secreta usada pela autenticação JWT. |
| `DB_DRIVER` | Seleciona `sqlite` ou `mysql`; padrão `sqlite`. |
| `SQLITE_FILENAME` | Caminho do arquivo SQLite usado pela API. |
| `DB_HOST` | Endereço do servidor MySQL em produção. |
| `DB_PORT` | Porta do MySQL; padrão `3306`. |
| `DB_USER` | Usuário da conexão MySQL. |
| `DB_PASSWORD` | Senha da conexão MySQL. |
| `DB_NAME` | Nome da base MySQL; padrão `cdp_db`. |
| `VITE_LOCAL_API_URL` | URL da API local usada pelo frontend no ambiente de desenvolvimento. |
| `VITE_API_URL` | URL da API online usada pelo frontend fora do localhost. |

### Estados, respostas e qualidade

| Termo | Definição no projeto |
| :--- | :--- |
| **Online** | Estado em que navegador e API são considerados acessíveis. |
| **Offline** | Estado sem conexão ou sem resposta da API, quando o cliente usa o IndexedDB. |
| **Fallback** | Alternativa automática usada quando o recurso preferencial falha. |
| **Status 200** | Resposta HTTP de operação concluída com sucesso. |
| **Status 201** | Resposta HTTP indicando que um recurso foi criado. |
| **Status 400** | Requisição inválida ou dados que não atendem às regras de validação. |
| **Status 401** | Credenciais ou token ausentes/incorretos. |
| **Status 403** | Usuário autenticado sem autorização para a operação solicitada. |
| **Status 404** | Recurso ou rota não encontrado. |
| **Status 500** | Falha interna no servidor. |
| **Validação** | Verificação de campos, tipos, valores positivos e propriedade dos dados antes de persistir. |
| **Integridade referencial** | Garantia de que referências entre tabelas apontam para registros válidos. |
| **Integridade monetária** | Estratégia de armazenamento em centavos para evitar erros de ponto flutuante. |
| **Responsividade** | Adaptação da interface a diferentes larguras de tela e dispositivos. |
| **Usabilidade** | Facilidade para localizar informações e realizar lançamentos em poucos passos. |
| **Manutenibilidade** | Organização que facilita correções, testes e evolução sem acoplamento excessivo. |
| **Performance** | Tempo de resposta da API e de renderização esperado pela interface. |
| **Portabilidade** | Capacidade de executar a aplicação em navegadores compatíveis e alternar entre SQLite e MySQL. |
| **Indexação** | Uso de índices no banco para melhorar consultas por usuário, data e categoria. |
| **Testes automatizados** | Execução programada de verificações comportamentais; a documentação prevê testes e critérios para ampliar a cobertura do projeto. |
| **Lighthouse** | Auditoria usada como referência para validar aspectos PWA e qualidade da interface. |
| **Build** | Processo que transforma o código frontend em arquivos estáticos para implantação. |
| **Deploy** | Publicação da aplicação e da API em ambiente de hospedagem. |
| **Deploy contínuo** | Atualização automática da aplicação após alterações aprovadas no repositório. |

### Regras resumidas do domínio

1. O usuário deve estar autenticado para consultar ou alterar movimentações, categorias protegidas e sincronização.
2. Os dados de um usuário não podem ser acessados ou modificados por outro usuário.
3. Toda movimentação deve possuir tipo `receita` ou `despesa`.
4. O valor da movimentação deve ser maior que zero.
5. O frontend converte valores monetários para centavos antes de persistir ou enviar à API.
6. O saldo é calculado como total de receitas menos total de despesas no período selecionado.
7. Lançamentos feitos sem conexão são mantidos no IndexedDB com o estado pendente.
8. Cada lançamento offline recebe um UUID exclusivo para evitar duplicação na sincronização.
9. Quando a conexão voltar, a fila é enviada ao backend e os itens confirmados são removidos do armazenamento local.
10. Categorias padrão são globais; categorias criadas por usuários são vinculadas ao respectivo `usuario_id`.