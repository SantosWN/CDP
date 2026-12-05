### RNF05 — Operação Híbrida & Tratamento de Indisponibilidade (Online / Offline)
* **Identificação:** RNF05
* **Descrição:** Priorizar a comunicação com a API online no Render e chavear automaticamente para armazenamento/backend local offline caso a conexão falhe ou esteja indisponível.
* **User Story Relacionada:** *“Como usuário, quero continuar cadastrando minhas despesas mesmo quando estiver sem sinal de internet, para que o sistema salve tudo localmente e envie para a nuvem quando a conexão retornar.”*
* **Critérios de Aceitação:**
  1. O cliente frontend deve tentar realizar requisições primariamente para a API online no Render.
  2. Ao detectar falha de rede ou queda da API, o sistema deve gravar os lançamentos no armazenamento local (**IndexedDB** / banco local **SQLite**) sem emitir erros travantes para o usuário.
  3. As movimentações salvas offline devem ser mantidas em uma fila local e sincronizadas automaticamente com a API online no Render assim que a conexão for reestabelecida, tratando eventuais duplicações.

---