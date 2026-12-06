### RNF04 — Desempenho & Otimização
* **Identificação:** RNF04
* **Descrição:** Assegurar tempos de resposta rápidos na API e carregamento ágil das telas e gráficos no cliente.
* **User Story Relacionada:** *“Como usuário, quero que o sistema carregue minhas movimentações e altere filtros de forma instantânea para não perder tempo.”*
* **Critérios de Aceitação:**
  1. O tempo médio de resposta da API hospedada no Render para consultas de listagem deve ser inferior a 2 segundos sob conexão estável.
  2. A navegação entre páginas e a aplicação de filtros no frontend React (gerado via Vite) devem responder em menos de 300ms.
  3. As tabelas do banco de dados relacional (MySQL no Render / SQLite local) devem possuir índices criados nas colunas `usuario_id` e `data` para otimizar as buscas.

---