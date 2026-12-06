# CDP (Controle De Despesas) — Especificação Detalhada dos Requisitos Não Funcionais (RNF)

Documento de especificação técnica contendo a lista completa dos **Requisitos Não Funcionais (RNF)** do projeto **CDP (Controle De Despesas)** — Sistema Híbrido de Controle de Despesas Pessoais.

Cada requisito apresenta sua **Identificação**, **Descrição**, **User Story Relacionada** e **Critérios de Aceitação** detalhados.

<br/>

## Tabela Resumo da Especificação RNF

| ID | Requisito | Categoria | User Story Relacionada | Critério Principal de Aceitação |
| :--- | :--- | :--- | :--- | :--- |
| **RNF01** | Segurança & Autenticação | Proteção de Dados | Criar conta e logar com segurança | Senhas com `bcrypt`, tokens `JWT` e isolamento por `usuario_id`. |
| **RNF02** | Usabilidade & Interface | UX / UI | Visualizar saldo e resumo facilmente | Dashboard claro, formulário simples e busca em histórico. |
| **RNF03** | Responsividade | Interface Adaptável | Usar no PC ou no celular | Layout fluido (React + Bootstrap) sem quebra em telas de 320px a 4K. |
| **RNF04** | Desempenho & Otimização | Eficiência | Transições e consultas rápidas | API < 2s, navegação frontend < 300ms e índices SQL. |
| **RNF05** | Operação Híbrida | Resiliência / Disponibilidade | Usar online e salvar offline | API Render prioritária com fallback para IndexedDB/SQLite local. |
| **RNF06** | Manutenibilidade | Arquitetura | Manter e evoluir código facilmente | Separação frontend/backend, migrações SQL e suporte a `.env`. |
| **RNF07** | Integridade de Dados | Consistência Financeira | Confiança total nos valores e cálculos | Valores salvos em centavos (inteiros), validação de positivos e FKs. |
| **RNF08** | Portabilidade & PWA| Mobile First  | Aplicação se adapta a qualquer dispositivo | Garantir a execução do sistema em qualquer navegador web moderno e permitir a instalação como PWA em dispositivos móveis |

<br/>

## 📋 Lista Detalhada dos Requisitos Não Funcionais
- <a href="./RNF - 01. Segurança & Autenticação.md">RNF - 01</a>
- <a href="./RNF - 02. Usabilidade & Interface.md">RNF - 02</a>
- <a href="./RNF - 03. Responsividade.md">RNF - 03</a>
- <a href="./RNF - 04. Desempenho & Otimização.md">RNF - 04</a>
- <a href="./RNF - 05. Operação Híbrida l Tratamento de Indisponibilidade (Online l Offline).md">RNF - 05</a>
- <a href="./RNF - 06. Manutenibilidade & Arquitetura..md">RNF - 06</a>
- <a href="./RNF - 07. Integridade de Dados i Regras Financeiras.md">RNF - 07</a>
- <a href="./RNF - 08. Portabilidade & PWA.md">RNF - 08</a>
