# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

## Estrutura das pastas

```text
projeto-cdp/
├── database/
│   ├── cdp_local.db
│   ├── init_db.py
│   ├── schema-cdp.sql
│   └── Mapa-do-Banco-de-Dados-CDP.md
├── docs/
│   ├── Arquitetura/
│   │   ├── ADR/
│   │   │   ├── ADR - 00. Documento-de-ADRs.md
│   │   │   ├── ADR - 01. Arquitetura Híbrida Online-First com Fallback Offline Local.md
│   │   │   ├── ADR - 02. Escolha da Stack Frontend (React + Vite + Bootstrap).md
│   │   │   ├── ADR - 03. Distribuição via Web Responsiva e Mobile Web (PWA).md
│   │   │   ├── ADR - 04. Escolha da API REST Backend (Node.js 24 LTS + Express).md
│   │   │   ├── ADR - 05. Estratégia de Bancos Relacionais (MySQL em Nuvem e SQLite Local).md
│   │   │   ├── ADR - 06. Armazenamento Offline no Cliente via IndexedDB.md
│   │   │   ├── ADR - 07. Garantia de Idempotência e Sincronização via UUIDs.md
│   │   │   ├── ADR - 08. Autenticação e Segurança (bcrypt + JWT + Isolamento por Usuário).md
│   │   │   ├── ADR - 09. Armazenamento Monetário em Valores Inteiros (Centavos).md
│   │   │   ├── ADR - 10. Hospedagem e Deploy Contínuo no Render (sem Docker).md
│   │   │   ├── ADR - 11. Estrutura Modular do Repositório e Padronização TypeScrip.md
│   │   │   └── ADR - 12. Remoção de Ferramentas Nativas (Android Studio, SDK e Capacitor).md
│   │   ├── Arquitetura.md
│   │   └── arquitetura.png
│   ├── Documento de Requisito/
│   │   └── Documento-de-Requisitos.md
│   └── RNF/
│       ├── RNF - 01. Segurança & Autenticação.md
│       ├── RNF - 02. Usabilidade & Interface.md
│       ├── RNF - 03. Responsividade.md
│       ├── RNF - 04. Desempenho & Otimização.md
│       ├── RNF - 05. Operação Híbrida l Tratamento de Indisponibilidade (Online l Offline).md
│       ├── RNF - 06. Manutenibilidade & Arquitetura..md
│       ├── RNF - 07. Integridade de Dados i Regras Financeiras.md
│       ├── RNF - 08. Portabilidade & PWA.md
│       └── Readme.md
├── public/
│   ├── favicon 64x64.ico
│   └── favicon_what 64x64.ico
├── src/
│   ├── components/
│   │   ├── footer.tsx
│   │   └── login.tsx
│   ├── App.css
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── README.md
├── tsconfig.app.json
├── tsconfig.json
├── tsconfig.node.json
└── vite.config.ts
```

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])

```

You can also install [eslint-plugin-react-x](https://npmx.dev/package/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://npmx.dev/package/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])

```
