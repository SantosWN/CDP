# Documento de Requisitos — CDP (Controle De Despesas)

**Status:** Em elaboração | **Versão:** 2.0 | **Data:** 04/12/2026  
**Autor(es):** Washington Souza | **Responsável (PO / Orientador):** Robson Barbosa Souza

---

## 1. Visão Geral

**Problema:** Grande parte dos indivíduos enfrenta sérias dificuldades para acompanhar os gastos diários, entender a distribuição do orçamento pessoal e manter o equilíbrio financeiro. Além disso, muitos aplicativos financeiros existentes no mercado exigem downloads pesados em lojas de aplicativos nativas, conexões ininterruptas com a internet para funcionar, ou possuem interfaces complexas que desestimulam o registro frequente no momento da compra.

**Solução:** O **CDP (Controle De Despesas)** é um sistema web responsivo e PWA (Progressive Web App) para gestão de finanças pessoais que atua de forma híbrida (online-first com fallback offline local). O sistema permite cadastrar receitas e despesas, classificar movimentações por categoria, visualizar o saldo líquido em um dashboard intuitivo e realizar lançamentos mesmo em cenários de ausência de sinal de internet, garantindo a sincronização automática dos dados assim que a conexão for reestabelecida.

**Público-alvo:** Pessoas físicas (estudantes, trabalhadores e famílias) que desejam organizar suas finanças diárias por computador ou smartphone de forma simples e direta, além do Administrador Técnico e Avaliadores/Orientadores do TCC.

**Stack prevista:** React + Vite + Bootstrap (Frontend Web e Mobile Web PWA) + Node.js (Express) + MySQL (Produção na nuvem Render) / SQLite (Desenvolvimento e Backend Local) + IndexedDB (Armazenamento offline local no navegador).

---

## 2. Stakeholders

| Stakeholder | Papel | Interesse principal |
| :--- | :--- | :--- |
| **Usuário Comum** | Usuário final (Finanças Pessoais) | Registrar receitas e despesas rapidamente, consultar histórico, visualizar saldos e operar via PC ou celular (com ou sem internet). |
| **Administrador Técnico** | Mantenedor de infraestrutura | Gerenciar variáveis de ambiente (`.env`), realizar deploys na nuvem (Render), monitorar disponibilidade e migrações do banco. |
| **Avaliador / Orientador (PO)** | Patrocinador acadêmico (Robson B. Souza) | Validar o cumprimento dos Requisitos Funcionais e Não Funcionais, qualidade do código, arquitetura híbrida e documentação de TCC. |
| **Equipe Dev / QA** | Implementador e testador | Garantir viabilidade técnica, manutenibilidade do código, testes automatizados/manuais e ausência de falhas na sincronização offline. |

---

## 3. Requisitos Funcionais (RF)

| ID | Descrição (O sistema deve...) | Prioridade (MoSCoW) | Critério de Aceitação |
| :--- | :--- | :--- | :--- |
| **RF-01** | permitir o cadastro e login de usuários com verificação de credenciais e geração de token de sessão | Must | E-mail válido, senha com hash seguro (`bcrypt`); token `JWT` retornado em logins válidos. |
| **RF-02** | permitir o cadastro de lançamentos financeiros (receita ou despesa) informando valor, data, descrição e categoria | Must | Valor numérico positivo (> 0); data válida; tipo obrigatoriamente "Receita" ou "Despesa". |
| **RF-03** | permitir a consulta de movimentações cadastradas do usuário autenticado | Must | O sistema retorna estritamente as movimentações associadas ao `usuario_id` logado. |
| **RF-04** | permitir a edição de dados de movimentações financeiras previamente cadastradas | Should | Alteração persiste no banco de dados e recalcula o saldo líquido no dashboard. |
| **RF-05** | permitir a exclusão de movimentações financeiras do histórico do usuário | Should | O registro é removido do banco/local e o valor é abatido dos totais consolidados. |
| **RF-06** | calcular e exibir o resumo financeiro mensal (saldo total, entradas e saídas) | Must | Saldo Líquido = Total de Receitas - Total de Despesas do período selecionado. |
| **RF-07** | permitir a categorização personalizada ou padrão das movimentações | Should | O lançamento deve possuir uma categoria válida associada (ex: Alimentação, Transporte, Lazer). |
| **RF-08** | permitir a pesquisa e filtragem de movimentações no histórico | Should | A busca por texto filtra a descrição e a filtragem por intervalo de datas exibe apenas movimentações do período. |
| **RF-09** | oferecer interface adaptável (responsiva) para Desktop, Tablet e Mobile Web | Must | Layout fluido em React + Bootstrap ajustando-se desde 320px até resoluções 4K sem quebra. |
| **RF-10** | suportar instalação como PWA (Progressive Web App) em dispositivos móveis | Should | Manifesto `manifest.json` e Service Worker ativos permitindo "Adicionar à Tela Inicial". |
| **RF-11** | permitir operação offline salvando lançamentos localmente quando a API estiver inacessível | Must | Em queda de conexão, o lançamento é gravado no IndexedDB com status 'Pendente' sem erro para o usuário. |
| **RF-12** | executar sincronização híbrida enviando a fila offline para a API online no Render ao reconectar | Must | A fila local é transmitida via HTTP para o MySQL no Render sem duplicação de lançamentos (validação por UUID). |

### Regras de Negócio Associadas (RN)

* **RN-01 (Valor Positivo):** O valor monetário da movimentação deve ser estritamente maior que zero (`> 0`).
* **RN-02 (Classificação de Tipo):** A movimentação deve ser obrigatoriamente classificada como 'Receita' ou 'Despesa'.
* **RN-03 (Propriedade dos Dados):** Um usuário autenticado só pode visualizar, editar ou excluir movimentações vinculadas ao seu próprio `usuario_id`.
* **RN-04 (Cálculo de Saldo):** O Saldo Líquido é determinado pela fórmula matemática: `Saldo = Total de Receitas - Total de Despesas`.
* **RN-05 (Filtro de Período):** Os resumos e totais mensais consideram exclusivamente a data da movimentação registrada.
* **RN-06 (Segurança de Senhas):** As senhas dos usuários nunca devem ser armazenadas em texto puro; devem utilizar hash `bcrypt` (fator de custo ≥ 10).
* **RN-07 (Fila Offline):** Registros efetuados sem conexão com a API online devem receber a flag/status `'Pendente'` no IndexedDB local.
* **RN-08 (Tratamento de Sincronização):** O processo de sincronização deve gerar um identificador único (UUID) para cada item offline a fim de impedir inserções duplicadas no banco MySQL ao reconectar.

---

## 4. Requisitos Não Funcionais (RNF)

| ID | Categoria | Descrição Mensurável | Critério de Aceitação / Medição |
| :--- | :--- | :--- | :--- |
| **RNF-01** | Segurança | Criptografia de senhas (`bcrypt`), autenticação `JWT` e isolamento por usuário | Senhas com hash `bcrypt` (fator 10); requisições protegidas via token no cabeçalho `Authorization: Bearer`; backend valida `usuario_id` em 100% dos endpoints. |
| **RNF-02** | Usabilidade | Interface limpa, dashboard simplificado e lançamento rápido | Dashboard exibe saldo/entradas/saídas no topo; formulário de lançamento com máximo 5 campos essenciais; busca em tempo real. |
| **RNF-03** | Responsividade | Adaptação para Desktop, Tablet e Mobile Web (PWA) | Breakpoints em Bootstrap (320px a 4K); botões com área de toque mínima de `44x44px` no mobile; sem rolagem horizontal indesejada. |
| **RNF-04** | Performance | Resposta rápida da API e renderização fluida no cliente | Tempo médio de resposta da API < 2000ms sob conexão estável; transições no frontend React < 300ms; tabelas com índices nas colunas `usuario_id` e `data`. |
| **RNF-05** | Operação Híbrida | Resiliência com fallback offline transparente | Tenta API no Render online; se inacessível, salva no IndexedDB/SQLite local sem travar a interface; fila é sincronizada automaticamente na reconexão. |
| **RNF-06** | Manutenibilidade | Arquitetura desacoplada, migrações SQL e variáveis `.env` | Separação estrita entre `frontend/src` e `backend/src`; scripts de migração compatíveis com MySQL e SQLite; configurações via `.env`. |
| **RNF-07** | Integridade de Dados | Consistência monetária e integridade referencial | Valores monetários salvos como inteiros representando centavos (ex: R$ 15,30 = `1530`); rejeição de valores nulos/negativos; restrições de Chave Estrangeira (FK). |
| **RNF-08** | Portabilidade & PWA | Execução universal em navegadores e suporte a instalação | Funcionamento em Chrome, Firefox, Safari e Edge; `manifest.json` e Service Worker configurados para atalho na tela inicial; zero dependência de empacotamento nativo (Android Studio/Capacitor). |

---

## 5. User Stories


### US-01 — Autenticação de Usuário

* **Como** usuário do sistema,
* **Eu quero** criar uma conta e realizar login com e-mail e senha,
* **Para que** eu possa acessar um ambiente reservado e gerenciar minhas finanças de forma segura.
* **Critérios de Aceitação (Given/When/Then):**
  * **Given** que informo um e-mail válido e uma senha com no mínimo 6 caracteres no formulário de cadastro,
  * **When** submeto o formulário de cadastro,
  * **Then** o sistema valida os dados, gera o hash da senha com `bcrypt`, salva o registro no banco de dados e permite que eu realize o login.
  * **Given** que estou na tela de login com credenciais corretas,
  * **When** clico em "Entrar",
  * **Then** o sistema retorna um token de sessão `JWT` e me direciona para o Dashboard.
* **Prioridade:** Must | **Pontos:** 5 | **DoD:** Rotas de autenticação testadas na API, senha armazenada com hash, token JWT funcionando e lint sem erros.

---

### US-02 — Cadastro de Lançamentos Financeiros

* **Como** usuário autenticado,
* **Eu quero** cadastrar receitas e despesas informando valor, descrição, data e categoria,
* **Para que** eu possa registrar minhas movimentações financeiras e manter meu controle atualizado.
* **Critérios de Aceitação (Given/When/Then):**
  * **Given** que estou autenticado no sistema e acesso o formulário de lançamento,
  * **When** informo os dados obrigatórios e confirmo o cadastro,
  * **Then** o sistema valida as informações e salva a movimentação vinculada à minha conta.
  * **Given** que informo um valor igual ou menor que zero,
  * **When** tento cadastrar a movimentação,
  * **Then** o sistema impede o cadastro e apresenta uma mensagem informando que o valor deve ser positivo.
* **Prioridade:** Must | **Pontos:** 5 | **DoD:** Cadastro de receitas e despesas funcionando, validações implementadas e dados persistidos corretamente.

---

### US-03 — Consulta de Movimentações Financeiras

* **Como** usuário autenticado,
* **Eu quero** visualizar minhas receitas e despesas cadastradas,
* **Para que** eu possa acompanhar minhas movimentações financeiras.
* **Critérios de Aceitação (Given/When/Then):**
  * **Given** que estou autenticado e possuo movimentações cadastradas,
  * **When** acesso a tela de movimentações,
  * **Then** o sistema apresenta somente os registros vinculados à minha conta.
  * **Given** que ainda não possuo movimentações cadastradas,
  * **When** acesso a tela de movimentações,
  * **Then** o sistema apresenta uma mensagem informando que não existem registros.
* **Prioridade:** Must | **Pontos:** 3 | **DoD:** Listagem funcionando, dados separados por usuário e consulta testada na API.

---

### US-04 — Edição de Movimentações Financeiras

* **Como** usuário autenticado,
* **Eu quero** editar os dados de uma receita ou despesa cadastrada,
* **Para que** eu possa corrigir informações ou atualizar meus registros financeiros.
* **Critérios de Aceitação (Given/When/Then):**
  * **Given** que possuo uma movimentação cadastrada,
  * **When** seleciono a opção de editar e altero suas informações,
  * **Then** o sistema valida os dados e atualiza o registro.
  * **Given** que tento editar uma movimentação pertencente a outro usuário,
  * **When** envio a solicitação de alteração,
  * **Then** o sistema impede a operação e não modifica o registro.
* **Prioridade:** Should | **Pontos:** 3 | **DoD:** Edição funcionando, validações implementadas e autorização verificada na API.

---

### US-05 — Exclusão de Movimentações Financeiras

* **Como** usuário autenticado,
* **Eu quero** excluir receitas e despesas cadastradas,
* **Para que** eu possa remover registros incorretos ou que não sejam mais necessários.
* **Critérios de Aceitação (Given/When/Then):**
  * **Given** que possuo uma movimentação cadastrada,
  * **When** seleciono a opção de excluir e confirmo a ação,
  * **Then** o sistema remove o registro e atualiza a listagem.
  * **Given** que seleciono a opção de excluir uma movimentação,
  * **When** o sistema solicita confirmação,
  * **Then** a exclusão somente é realizada após minha confirmação.
* **Prioridade:** Should | **Pontos:** 2 | **DoD:** Exclusão funcionando, confirmação implementada e registros atualizados corretamente.

---

### US-06 — Resumo Financeiro Mensal

* **Como** usuário autenticado,
* **Eu quero** visualizar um resumo mensal das minhas receitas, despesas e saldo,
* **Para que** eu possa acompanhar minha situação financeira e entender meus resultados.
* **Critérios de Aceitação (Given/When/Then):**
  * **Given** que possuo receitas e despesas cadastradas,
  * **When** acesso o Dashboard e seleciono um mês,
  * **Then** o sistema apresenta o total de receitas, o total de despesas e o saldo do período.
  * **Given** que o sistema calcula meu saldo,
  * **When** realiza a soma das movimentações do período,
  * **Then** considera o saldo como a diferença entre receitas e despesas.
* **Prioridade:** Must | **Pontos:** 5 | **DoD:** Cálculos financeiros implementados e valores apresentados corretamente no Dashboard.

---

### US-07 — Categorização de Movimentações

* **Como** usuário autenticado,
* **Eu quero** organizar minhas receitas e despesas por categorias,
* **Para que** eu possa identificar com mais facilidade a origem dos meus ganhos e gastos.
* **Critérios de Aceitação (Given/When/Then):**
  * **Given** que estou cadastrando ou editando uma movimentação,
  * **When** seleciono uma categoria disponível,
  * **Then** o sistema associa a categoria ao lançamento.
  * **Given** que possuo movimentações categorizadas,
  * **When** visualizo meus registros,
  * **Then** o sistema apresenta a categoria correspondente a cada movimentação.
* **Prioridade:** Should | **Pontos:** 3 | **DoD:** Categorias disponíveis no formulário e associação persistida corretamente.

---

### US-08 — Pesquisa e Filtragem de Movimentações

* **Como** usuário autenticado,
* **Eu quero** pesquisar e filtrar minhas movimentações financeiras,
* **Para que** eu possa encontrar registros específicos de maneira rápida.
* **Critérios de Aceitação (Given/When/Then):**
  * **Given** que possuo movimentações cadastradas,
  * **When** utilizo os filtros de período, tipo ou categoria,
  * **Then** o sistema apresenta somente os registros que correspondem aos critérios selecionados.
  * **Given** que realizo uma pesquisa sem resultados correspondentes,
  * **When** o sistema processa os filtros,
  * **Then** apresenta uma mensagem informando que nenhuma movimentação foi encontrada.
* **Prioridade:** Should | **Pontos:** 3 | **DoD:** Filtros implementados e resultados de pesquisa validados.

---

### US-09 — Interface Responsiva

* **Como** usuário do sistema,
* **Eu quero** acessar uma interface adaptável a diferentes tamanhos de tela,
* **Para que** eu possa utilizar o sistema tanto no computador quanto em dispositivos móveis.
* **Critérios de Aceitação (Given/When/Then):**
  * **Given** que acesso o sistema por um computador,
  * **When** abro as telas do sistema,
  * **Then** os elementos são apresentados de forma organizada e adequada à resolução.
  * **Given** que acesso o sistema por um celular ou tablet,
  * **When** navego pelas funcionalidades,
  * **Then** a interface se adapta ao tamanho da tela e permite a utilização dos recursos.
* **Prioridade:** Must | **Pontos:** 3 | **DoD:** Interface testada em diferentes resoluções e componentes responsivos implementados com Bootstrap.

---

### US-10 — Instalação como PWA

* **Como** usuário do sistema,
* **Eu quero** instalar o CDP como um aplicativo no meu dispositivo,
* **Para que** eu possa acessar o sistema de maneira prática, sem precisar abrir o navegador e digitar o endereço toda vez.
* **Critérios de Aceitação (Given/When/Then):**
  * **Given** que acesso o sistema por um navegador compatível,
  * **When** a aplicação atende aos requisitos de instalação,
  * **Then** o navegador disponibiliza a opção de instalar o aplicativo.
  * **Given** que realizo a instalação do sistema,
  * **When** abro o aplicativo pelo dispositivo,
  * **Then** o sistema inicia com sua interface e funcionalidades disponíveis.
* **Prioridade:** Should | **Pontos:** 5 | **DoD:** `manifest.json` configurado, Service Worker registrado e instalação testada em navegador compatível.

---

### US-11 — Operação Offline

* **Como** usuário do sistema,
* **Eu quero** registrar e consultar movimentações mesmo sem conexão com a internet,
* **Para que** eu possa continuar controlando minhas finanças em situações sem acesso à rede.
* **Critérios de Aceitação (Given/When/Then):**
  * **Given** que estou sem conexão com a internet,
  * **When** cadastro uma nova movimentação,
  * **Then** o sistema armazena o registro localmente no `IndexedDB` com o status "Pendente".
  * **Given** que existem movimentações armazenadas localmente,
  * **When** acesso o sistema sem conexão,
  * **Then** o sistema permite visualizar os dados disponíveis no dispositivo.
* **Prioridade:** Must | **Pontos:** 8 | **DoD:** Armazenamento local com IndexedDB funcionando e cadastro e consulta offline testados.

---

### US-12 — Sincronização Híbrida

* **Como** usuário do sistema,
* **Eu quero** que minhas movimentações realizadas offline sejam sincronizadas quando a conexão retornar,
* **Para que** meus dados permaneçam atualizados entre o armazenamento local e o servidor.
* **Critérios de Aceitação (Given/When/Then):**
  * **Given** que possuo movimentações pendentes armazenadas no dispositivo,
  * **When** a conexão com a internet é restabelecida,
  * **Then** o sistema envia os registros pendentes para a API e atualiza seus status após a confirmação.
  * **Given** que ocorre uma falha durante a sincronização,
  * **When** o sistema identifica que um registro não foi enviado corretamente,
  * **Then** mantém o registro pendente para uma nova tentativa e evita a criação de duplicatas.
* **Prioridade:** Must | **Pontos:** 8 | **DoD:** Sincronização entre IndexedDB e API testada, tratamento de falhas implementado e duplicações evitadas.

---

### US-13 — Relatórios Gráficos Financeiros

* **Como** usuário autenticado,
* **Eu quero** visualizar gráficos sobre minhas receitas e despesas,
* **Para que** eu possa compreender melhor meus hábitos financeiros e analisar meus gastos.
* **Critérios de Aceitação (Given/When/Then):**
  * **Given** que possuo movimentações financeiras cadastradas,
  * **When** acesso a área de relatórios,
  * **Then** o sistema apresenta gráficos com informações sobre minhas receitas e despesas.
  * **Given** que seleciono um período para análise,
  * **When** aplico o filtro,
  * **Then** os gráficos são atualizados de acordo com as movimentações do período selecionado.
* **Prioridade:** Could | **Pontos:** 5 | **DoD:** Gráficos implementados, dados apresentados corretamente e filtros por período testados.

---

## 6. Priorização MoSCoW

| Prioridade | Itens / Requisitos Incluídos |
| :--- | :--- |
| **Must have** (Essencial para o MVP) | RF-01 (Autenticação), RF-02 (Cadastro), RF-03 (Consulta), RF-06 (Resumo Financeiro), RF-09 (Responsividade), RF-11 (Operação Offline), RF-12 (Sincronização Híbrida), RNF-01 (Segurança), RNF-02 (Usabilidade), RNF-04 (Desempenho), RNF-05 (Operação Híbrida), RNF-08 (Integridade), US-01, US-02, US-05. |
| **Should have** (Importante para release final) | RF-04 (Edição), RF-05 (Exclusão), RF-07 (Categorização), RF-08 (Busca e Filtros), RF-10 (Suporte a PWA), RNF-03 (Responsividade Mobile), RNF-06 (Portabilidade), RNF-07 (Manutenibilidade), US-03, US-04. |
| **Could have** (Desejável se houver tempo) | RF-13 (Gráficos de Distribuição por Categoria), exportação básica do histórico em formato texto/CSV. |
| **Won't have** (Fora do escopo desta versão) | Aplicativo nativo empacotado para Android/iOS (Android Studio / Capacitor removidos), conteinerização via Docker, PostgreSQL, integração bancária automática (Open Finance / PIX). |

---

## 7. Matriz de Rastreabilidade

| Requisito | Issue / Módulo | Arquivo / Componente (`projeto-cdp`) | Teste / Validação |
| :--- | :--- | :--- | :--- |
| **RF-01 / RNF-01** | `#01 - Auth` | `backend/src/controllers/authController.js` & `src/App.tsx` | Teste de login com senha correta/incorreta e token `JWT` |
| **RF-02 / RNF-08** | `#02 - Lançamentos` | `src/components/TransactionForm.tsx` & `backend/src/controllers/transactionController.js` | Teste de inserção com valor positivo e conversão em centavos |
| **RF-03 / RN-03** | `#03 - Consulta` | `src/components/TransactionList.tsx` | Validação de filtro por `usuario_id` na API |
| **RF-06 / RNF-02** | `#04 - Dashboard` | `src/components/Dashboard.tsx` & `src/App.tsx` | Teste unitário da fórmula `Saldo = Receitas - Despesas` |
| **RF-09 / RNF-03** | `#05 - Layout` | `src/App.css`, `src/index.css` & Bootstrap | Teste de responsividade em resoluções 320px, 768px, 1024px e 1920px |
| **RF-10 / RNF-06** | `#06 - PWA` | `index.html`, `public/manifest.json` & Service Worker | Auditoria PWA no Google Lighthouse (PWA Score > 90) |
| **RF-11 / RNF-05** | `#07 - Offline` | `src/services/offlineStorage.ts` (IndexedDB) | Teste manual com modo 'Offline' ativado na aba DevTools do navegador |
| **RF-12 / RN-08** | `#08 - Sync` | `src/services/syncService.ts` | Teste de reconexão e envio da fila offline com verificação de UUID |

---

## 8. Fora de Escopo (v1)

* **Aplicativos Nativos em Lojas:** Nenhuma compilação nativa para Android (APK/AAB) via Capacitor ou Android Studio; o foco é 100% Web e Mobile Web (PWA).
* **Containers e Orquestração:** Não será utilizado Docker ou Docker Compose.
* **Banco de Dados PostgreSQL:** A pilha de banco relacional é estritamente MySQL na nuvem (Render) e SQLite no ambiente de desenvolvimento local.
* **Integração Bancária Automática:** Não há suporte a Open Finance, leitura de extratos OFX/PDF ou conexão automática com contas bancárias.
* **Sincronização Bidirecional Complexa:** Não há resolução avançada de conflitos para alterações simultâneas feitas em múltiplos dispositivos pelo mesmo usuário.

---

## 9. Glossário

| Termo | Definição |
| :--- | :--- |
| **CDP** | Sigla oficial do projeto: **Controle De Despesas**. |
| **PWA** | *Progressive Web App* — aplicação web que utiliza tecnologias modernas para oferecer experiência semelhante a um app nativo, permitindo instalação na tela inicial do celular. |
| **Service Worker** | Script executado pelo navegador em segundo plano que gerencia caches de rede e permite a interceptação de requisições offline. |
| **IndexedDB** | Banco de dados NoSQL embarcado nos navegadores web modernos para armazenamento persistente de objetos no lado do cliente. |
| **Render** | Plataforma de hospedagem na nuvem (*Cloud Application Hosting*) utilizada para a implantação da API REST Node.js e do banco de dados MySQL em produção. |
| **REST** | *Representational State Transfer* — estilo arquitetural para sistemas distribuídos baseado em recursos e verbos HTTP padronizados (GET, POST, PUT, DELETE). |
| **JWT** | *JSON Web Token* — padrão de mercado compacto e autocontido para transmissão segura de informações entre partes como um objeto JSON autenticado. |
| **bcrypt** | Função de hash criptográfico projetada para proteção de senhas contra ataques de força bruta. |
| **MoSCoW** | Técnica de priorização de requisitos dividida em: *Must have* (Obrigatório), *Should have* (Importante), *Could have* (Desejável) e *Won't have* (Fora do escopo atual). |
| **DoD** | *Definition of Done* (Definição de Pronto) — conjunto de critérios objetivos necessários para considerar um requisito ou tarefa concluído. |
