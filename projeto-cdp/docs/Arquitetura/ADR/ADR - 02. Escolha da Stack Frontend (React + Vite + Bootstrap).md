### ADR-002 — Escolha da Stack Frontend (React + Vite + Bootstrap)

* **Status:** Aceito
* **Data:** 03/12/2026
* **Componentes Afetados:** `projeto-cdp/src/`, `vite.config.ts`, interface gráfica.

#### 1. Contexto
A aplicação necessita de uma interface gráfica reativa, de alto desempenho na renderização de dados financeiros (cards de saldo, listas e gráficos) e com inicialização e compilação rápidas para os desenvolvedores.

#### 2. Decisão
Utilizar a biblioteca **React.js** em conjunto com a ferramenta de build **Vite** e o framework estilizado **Bootstrap 5 + CSS3**:
* **React:** Construção de componentes reutilizáveis, gerenciamento de estado via Context API e ciclo de vida reativo.
* **Vite:** Substituição do Create React App por uma ferramenta de build ultrarrápida baseada em ES Modules.
* **Bootstrap 5:** Componentes visuais responsivos (grids, modais, formulários, alertas) e utilitários de layout.

#### 3. Consequências
* **Positivas:**
  * Tempo de carregamento e inicialização em desenvolvimento (*Hot Module Replacement*) inferior a 300ms.
  * Facilidade de componentização das telas de Login, Dashboard, Lançamento e Histórico.
  * Ecossistema robusto e maduro de bibliotecas JavaScript.
* **Trade-offs / Cuidados:**
  * Necessidade de padronizar componentes para evitar código duplicado em telas distintas.

---