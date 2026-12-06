### RNF07 — Integridade de Dados & Regras Financeiras
* **Identificação:** RNF07
* **Descrição:** Garantir a precisão dos cálculos financeiros, a validação de tipos e formatos de entrada e a integridade referencial dos dados no banco.
* **User Story Relacionada:** *“Como usuário, quero ter certeza absoluta de que os valores monetários salvos não sofrerão erros de arredondamento ou distorções no cálculo do meu saldo.”*
* **Critérios de Aceitação:**
  1. Todos os valores monetários devem ser armazenados no banco de dados como números inteiros representando centavos (exemplo: R$ 15,30 é armazenado como `1530`), evitando imprecisões de ponto flutuante.
  2. As validações no frontend e backend devem rejeitar movimentações com valores menores ou iguais a zero ou com datas inválidas.
  3. O banco relacional deve aplicar restrições de chave estrangeira (*Foreign Keys*), garantindo que toda movimentação esteja vinculada a um usuário e a uma categoria válidos.

---