### ADR-009 — Armazenamento Monetário em Valores Inteiros (Centavos)

* **Status:** Aceito
* **Data:** 05/12/2026
* **Componentes Afetados:** Esquema SQL, máscaras de formulário frontend, rotinas de cálculo de saldo.

#### 1. Contexto
O uso de tipos de ponto flutuante (`FLOAT`, `DOUBLE`) em linguagens de programação e bancos de dados gera erros de arredondamento binário acumulados (ex: `0.1 + 0.2 = 0.30000000000000004`), o que é inaceitável em aplicações financeiras.

#### 2. Decisão
Armazenar todos os valores monetários no banco de dados como números inteiros (`INTEGER` / `BIGINT`) representando **centavos**:
* Exemplo: R$ 10,00 é armazenado como `1000`.
* Exemplo: R$ 15,30 é armazenado como `1530`.
* A conversão para exibição formatada em Reais (R$) é realizada exclusivamente na camada visual do frontend.

#### 3. Consequências
* **Positivas:**
  * Erro de arredondamento totalmente eliminado em somatórios e cálculos de saldo.
  * Operações matemáticas simples e de altíssima velocidade no banco de dados e backend.
* **Trade-offs / Cuidados:**
  * Necessidade de aplicar funções de conversão (`centavosParaReais` e `reaisParaCentavos`) na camada de apresentação.

---