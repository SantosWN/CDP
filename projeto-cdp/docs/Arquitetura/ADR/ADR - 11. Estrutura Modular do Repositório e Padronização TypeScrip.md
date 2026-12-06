### ADR-011 — Estrutura Modular do Repositório e Padronização TypeScript/Vite

* **Status:** Aceito
* **Data:** 05/12/2026
* **Componentes Afetados:** Estrutura de arquivos do projeto (`projeto-cdp/`), mapeamento visual conforme `anexo1.png`.

#### 1. Contexto
Garantir a rastreabilidade entre a documentação do projeto e o código-fonte real mantido no repositório.

#### 2. Decisão
Organizar o repositório em uma estrutura modular conforme mapeado no documento visual `anexo1.png`:
```text
CDP/
└── projeto-cdp/
    ├── docs/
    │   └── RNF/
    │       ├── Readme.md
    │       ├── RNF - 01. Segurança & Autenticação.md
    │       ├── RNF - 02. Usabilidade & Interface.md
    │       ├── RNF - 03. Responsividade.md
    │       ├── RNF - 04. Desempenho & Otimização.md
    │       ├── RNF - 05. Operação Híbrida (Online-Offline).md
    │       ├── RNF - 06. Manutenibilidade & Arquitetura.md
    │       ├── RNF - 07. Integridade de Dados.md
    │       └── RNF - 08. Portabilidade & PWA
    ├── src/
    │   ├── App.css
    │   ├── App.tsx
    │   ├── index.css
    │   └── main.tsx
    ├── .gitignore
    ├── eslint.config.js
    ├── index.html
    ├── package-lock.json
    ├── package.json
    ├── README.md
    ├── tsconfig.app.json
    ├── tsconfig.json
    ├── tsconfig.node.json
    ├── vite.config.ts
    └── LICENSE
```

#### 3. Consequências
* **Positivas:**
  * Alinhamento 100% fiel entre o repositório de desenvolvimento e a documentação acadêmica.
  * Manutenibilidade e legibilidade aprimoradas para desenvolvedores e avaliadores da banca.

---