# Regras de Negócio (RN) — CONTROLE DE DESPESAS PESSOAL - (CDP)

> Sistema de Controle de Despesas Pessoais — Web e Mobile Web

Cada regra de negócio está documentada em um arquivo separado.

| ID | Arquivo | Resumo |
|---|---|---|
| RN01 | <a href="../Regras de Negocio/RN/RN - 01.Valor Positivo.md">[RN - 01. Valor Positivo.md] </a>  | O valor de uma movimentação deve ser sempre maior que zero | 
| RN02 | <a href="../Regras de Negocio/RN/RN - 02. Classificacao de Tipo.md">[RN - 02. Classificação de Tipo.md] </a> | Toda movimentação é Receita ou Despesa |
| RN03 | <a href="../Regras de Negocio/RN/RN - 03. Propriedade dos Dados.md"> [RN - 03. Propriedade dos Dados.md]</a> | Um usuário só acessa seus próprios dados |
| RN04 | <a href="../Regras de Negocio/RN/RN - 04. Calculo de Saldo.md"> [RN - 04. Cálculo de Saldo.md] </a>| Saldo = Receitas − Despesas |
| RN05 | <a href="../Regras de Negocio/RN/RN - 05. Seguranca de Senhas.md"> [RN - 05. Segurança de Senhas.md] </a> | Senhas nunca são armazenadas em texto puro |
| RN06 | <a href="../Regras de Negocio/RN/RN - 06. Fila Offline.md"> [RN - 06. Fila Offline.md] </a>| Registros offline recebem status "Pendente" |
| RN07 | <A href="../Regras de Negocio/RN/RN - 07. Tratamento de Sincronizacao.md">[RN - 07. Tratamento de Sincronização.md]  </a>| Evita duplicatas e trata falhas na sincronização |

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
