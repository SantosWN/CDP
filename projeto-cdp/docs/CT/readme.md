# 📋 Documentação de Casos de Teste (QA)

Este documento apresenta os **27 Casos de Teste (CTs)** executados para validar os Requisitos Funcionais (RF-01 a RF-09) da aplicação de gestão financeira.

---

## 🔐 RF-01: Cadastro e Login de Usuários

| ID | Cenário de Teste | Pré-condição | Passos para Execução | Resultado Esperado | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **CT-01** | Cadastro de usuário com dados válidos | Estar na tela de cadastro | 1. Preencher nome, e-mail válido e senha.<br>2. Clicar em "Cadastrar". | Usuário cadastrado com sucesso e redirecionado para o login/dashboard. | ✅ Aprovado |
| **CT-02** | Cadastro com formato de e-mail inválido | Estar na tela de cadastro | 1. Inserir e-mail sem `@` ou domínio.<br>2. Preencher demais campos e enviar. | O sistema bloqueia o envio e exibe mensagem de erro de formato de e-mail. | ✅ Aprovado |
| **CT-03** | Login com credenciais válidas e geração de JWT | Possuir usuário cadastrado | 1. Informar e-mail e senha corretos.<br>2. Clicar em "Entrar". | Login realizado, token JWT gerado/armazenado e acesso liberado ao sistema. |  |
| **CT-04** | Login com credenciais inválidas | Estar na tela de login | 1. Informar e-mail válido e senha incorreta.<br>2. Clicar em "Entrar". | O sistema nega o acesso e exibe alerta de credenciais inválidas. | |
| **CT-05** | Verificação de criptografia de senha (bcrypt) | Usuário recém-cadastrado | 1. Consultar a tabela de usuários no banco de dados. | A senha está armazenada como hash seguro (`bcrypt`), nunca em texto plano. | |

### 📸 Evidências (RF-01)
* **CT-01 / CT-02 (Cadastro e Validação):**
  ![Evidência RF-01 Cadastro](./prints/rf01-cadastro.png)
* **CT-03 / CT-04 (Login e Token JWT):**
  ![Evidência RF-01 Login](./prints/rf01-login.png)
* **CT-05 (Hash Bcrypt no Banco):**
  ![Evidência RF-01 Banco](./prints/rf01-banco.png)

---

## 💰 RF-02: Cadastro de Lançamentos Financeiros

| ID | Cenário de Teste | Pré-condição | Passos para Execução | Resultado Esperado | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **CT-06** | Registrar lançamento do tipo "Receita" | Usuário autenticado | 1. Abrir formulário de lançamento.<br>2. Selecionar tipo "Receita", preencher valor (>0), data, descrição e categoria.<br>3. Salvar. | Receita registrada com sucesso e exibida no histórico. |  |
| **CT-07** | Registrar lançamento do tipo "Despesa" | Usuário autenticado | 1. Abrir formulário de lançamento.<br>2. Selecionar tipo "Despesa", preencher valor (>0), data, descrição e categoria.<br>3. Salvar. | Despesa registrada com sucesso e exibida no histórico. |  |
| **CT-08** | Validar valor numérico maior que zero | Usuário autenticado | 1. Tentar cadastrar lançamento com valor `0`, negativo (`-50`) ou texto.<br>2. Clicar em salvar. | O sistema impede o registro e solicita um valor numérico positivo. | |
| **CT-09** | Validar data e campos obrigatórios | Usuário autenticado | 1. Deixar campos obrigatórios em branco ou inserir data inválida.<br>2. Clicar em salvar. | O sistema bloqueia o envio e destaca os campos pendentes/inválidos. |  |
| **CT-10** | Validar obrigatoriedade do tipo de lançamento | Usuário autenticado | 1. Preencher valor, data e descrição sem selecionar "Receita" ou "Despesa".<br>2. Salvar. | O sistema exige a seleção de um dos dois tipos permitidos. |  |

### 📸 Evidências (RF-02)
* **CT-06 / CT-07 (Cadastro de Receita e Despesa):**
  ![Evidência RF-02 Sucesso](./prints/rf02-sucesso.png)
* **CT-08 / CT-09 / CT-10 (Validações do Formulário):**
  ![Evidência RF-02 Validacao](./prints/rf02-validacao.png)

---

## 📊 RF-03: Consulta de Movimentações Financeiras

| ID | Cenário de Teste | Pré-condição | Passos para Execução | Resultado Esperado | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **CT-11** | Consultar histórico do usuário logado | Usuário autenticado com registros | 1. Acessar a tela de histórico/movimentações. | O sistema lista apenas as movimentações vinculadas ao `usuario_id` logado. |  |
| **CT-12** | Garantir isolamento de dados entre usuários | Existirem 2 usuários com dados | 1. Logar com Usuário A e verificar lista.<br>2. Logar com Usuário B e verificar lista. | Nenhum usuário visualiza lançamentos pertencentes a outras contas. |  |
| **CT-13** | Bloquear consulta sem autenticação | Usuário deslogado | 1. Tentar acessar a URL do histórico ou rota da API sem token JWT. | O sistema bloqueia o acesso (HTTP 401) e redireciona para o login. |  |

### 📸 Evidências (RF-03)
* **CT-11 / CT-12 (Listagem por Usuário):**
  ![Evidência RF-03 Consulta](./prints/rf03-consulta.png)

---

## ✏️ RF-04: Edição de Movimentações Financeiras

| ID | Cenário de Teste | Pré-condição | Passos para Execução | Resultado Esperado | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **CT-14** | Editar dados de uma movimentação | Existir lançamento cadastrado | 1. Clicar em "Editar" em um lançamento.<br>2. Alterar descrição e valor.<br>3. Confirmar alteração. | Os dados são atualizados no banco e exibidos na listagem. | ✅ Aprovado |
| **CT-15** | Recalcular saldo após edição | Existir lançamento cadastrado | 1. Editar o valor de uma receita ou despesa.<br>2. Verificar o resumo no dashboard. | O saldo líquido é recalculado automaticamente refletindo o novo valor. | ✅ Aprovado |
| **CT-16** | Bloquear edição com valor inválido | Estar na tela de edição | 1. Alterar o valor do lançamento para `0` ou negativo.<br>2. Tentar salvar. | O sistema impede a atualização e exibe mensagem de validação. | ✅ Aprovado |

### 📸 Evidências (RF-04)
* **CT-14 / CT-15 (Edição e Recálculo de Saldo):**
  ![Evidência RF-04 Edicao](./prints/rf04-edicao.png)

---

## 🗑️ RF-05: Exclusão de Movimentações Financeiras

| ID | Cenário de Teste | Pré-condição | Passos para Execução | Resultado Esperado | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **CT-17** | Excluir movimentação do histórico | Existir lançamento cadastrado | 1. Clicar em "Excluir" em um registro.<br>2. Confirmar a remoção. | O registro é removido do banco de dados e desaparece do histórico. | ✅ Aprovado |
| **CT-18** | Abater valor excluído dos totais | Existir lançamento cadastrado | 1. Excluir um lançamento.<br>2. Conferir os cards de totais e saldo líquido. | O valor removido é subtraído imediatamente dos totais consolidados. | ✅ Aprovado |

### 📸 Evidências (RF-05)
* **CT-17 / CT-18 (Exclusão e Atualização dos Totais):**
  ![Evidência RF-05 Exclusao](./prints/rf05-exclusao.png)

---

## 📈 RF-06: Resumo Financeiro Mensal

| ID | Cenário de Teste | Pré-condição | Passos para Execução | Resultado Esperado | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **CT-19** | Validar cálculo do resumo mensal | Mês com receitas e despesas | 1. Acessar o dashboard.<br>2. Conferir Total de Receitas, Despesas e Saldo Líquido. | O cálculo segue exatamente: `Saldo Líquido = Total Receitas - Total Despesas`. |  |
| **CT-20** | Atualizar resumo ao trocar período | Registros em meses diferentes | 1. Alterar o seletor de mês/período no dashboard. | Os indicadores atualizam exibindo apenas os dados do período selecionado. |  |
| **CT-21** | Exibir resumo de mês sem movimentações | Mês vazio selecionado | 1. Selecionar um mês sem lançamentos cadastrados. | O sistema exibe `R$ 0,00` nos indicadores sem erros de tela. |  |

### 📸 Evidências (RF-06)
* **CT-19 / CT-20 (Resumo Mensal e Filtro de Período):**
  ![Evidência RF-06 Resumo](./prints/rf06-resumo.png)

---

## 🏷️ RF-07: Categorização de Movimentações

| ID | Cenário de Teste | Pré-condição | Passos para Execução | Resultado Esperado | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **CT-22** | Associar categoria padrão ao lançamento | Estar no formulário de cadastro | 1. Selecionar uma categoria padrão (ex: Alimentação, Transporte, Lazer).<br>2. Salvar lançamento. | Lançamento salvo e exibido com a tag da categoria escolhida. | |
| **CT-23** | Criar e associar categoria personalizada | Usuário autenticado | 1. Criar uma nova categoria personalizada.<br>2. Vincular a um lançamento e salvar. | Nova categoria disponível na lista e associada corretamente ao registro. |  |

### 📸 Evidências (RF-07)
* **CT-22 / CT-23 (Categorias Padrão e Personalizada):**
  ![Evidência RF-07 Categorias](./prints/rf07-categorias.png)

---

## 🔍 RF-08: Pesquisa e Filtragem de Movimentações

| ID | Cenário de Teste | Pré-condição | Passos para Execução | Resultado Esperado | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **CT-24** | Pesquisar movimentações por texto | Existirem lançamentos variados | 1. Digitar uma palavra-chave na barra de busca (ex: "Supermercado"). | A lista filtra e exibe apenas os lançamentos que contêm o termo na descrição. | |
| **CT-25** | Filtrar movimentações por intervalo de datas | Existirem lançamentos em datas variadas | 1. Definir uma Data Inicial e Data Final no filtro.<br>2. Aplicar filtro. | Apenas as movimentações dentro do intervalo selecionado são exibidas. |  |

### 📸 Evidências (RF-08)
* **CT-24 / CT-25 (Busca por Texto e Filtro de Data):**
  ![Evidência RF-08 Filtros](./prints/rf08-filtros.png)

---

## 📱 RF-09: Interface Responsiva

| ID | Cenário de Teste | Pré-condição | Passos para Execução | Resultado Esperado | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **CT-26** | Validar layout em resolução Desktop | Aplicação em execução | 1. Acessar o sistema em tela `1920x1080` ou `1366x768`. | Elementos alinhados, menus visíveis e boa legibilidade. | |
| **CT-27** | Validar layout em resolução Mobile | Aplicação em execução | 1. Simular tela mobile (`375x667`) via DevTools.<br>2. Navegar pelas telas e formulários. | Interface adaptada sem quebra de layout ou rolagem horizontal indesejada. |  |

### 📸 Evidências (RF-09)
