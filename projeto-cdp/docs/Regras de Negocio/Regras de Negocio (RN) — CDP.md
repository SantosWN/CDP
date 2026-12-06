# Regras de Negócio (RN) — CONTROLE DE DESPESAS PESSOAL - (CDP)

> Sistema de Controle de Despesas Pessoais — Web e Mobile Web

Cada regra de negócio está documentada em um arquivo separado.

| ID | Arquivo | Resumo |
|---|---|---|
| RN01 | [RN - 01. Valor Positivo.md](./RN%20-%2001.%20Valor%20Positivo.md) | O valor de uma movimentação deve ser sempre maior que zero |
| RN02 | [RN - 02. Classificação de Tipo.md](./RN%20-%2002.%20Classifica%C3%A7%C3%A3o%20de%20Tipo.md) | Toda movimentação é Receita ou Despesa |
| RN03 | [RN - 03. Propriedade dos Dados.md](./RN%20-%2003.%20Propriedade%20dos%20Dados.md) | Um usuário só acessa seus próprios dados |
| RN04 | [RN - 04. Cálculo de Saldo.md](./RN%20-%2004.%20C%C3%A1lculo%20de%20Saldo.md) | Saldo = Receitas − Despesas |
| RN05 | [RN - 05. Segurança de Senhas.md](./RN%20-%2005.%20Seguran%C3%A7a%20de%20Senhas.md) | Senhas nunca são armazenadas em texto puro |
| RN06 | [RN - 06. Fila Offline.md](./RN%20-%2006.%20Fila%20Offline.md) | Registros offline recebem status "Pendente" |
| RN07 | [RN - 07. Tratamento de Sincronização.md](./RN%20-%2007.%20Tratamento%20de%20Sincroniza%C3%A7%C3%A3o.md) | Evita duplicatas e trata falhas na sincronização |

## Resumo por categoria

| ID | Categoria | Camada principal de validação |
|---|---|---|
| RN01 | Integridade de dados | Frontend + Backend |
| RN02 | Integridade de dados | Frontend + Backend + Banco |
| RN03 | Segurança / Autorização | Backend (API) |
| RN04 | Regra de cálculo | Backend + Frontend (offline) |
| RN05 | Segurança | Backend |
| RN06 | Operação offline | Frontend (IndexedDB) |
| RN07 | Sincronização | Frontend + Backend |

---
