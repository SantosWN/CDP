# CDP (Controle De Despesas) — Registros de Decisão de Arquitetura (ADRs)

**Projeto:** CDP — Controle De Despesas (Sistema Híbrido Web e Mobile Web PWA)  
**Status Geral:** Aceito / Em Vigor  
**Versão:** 2.0  
**Data:** 06/12/2026  
**Autor(es):** Robert Douglas <br/>
**Orientador:** Robson Barbosa Souza  

---

## 📌 Visão Geral dos Registros de Decisão de Arquitetura (ADRs)

Este documento consolida os **Registros de Decisão de Arquitetura (Architectural Decision Records - ADRs)** do projeto **CDP (Controle De Despesas)**. As ADRs documentam as escolhas técnicas essenciais, arquiteturais, de infraestrutura e de regras de negócio adotadas pela equipe, acompanhadas de seus respectivos contextos, justificativas e consequências.

---
<a href="./ADR - 01. Arquitetura Híbrida Online-First com Fallback Offline Local.md">ADR - 01 Arquitetura Híbrida Online-First com Fallback Offline Local</a> <br/>
<a href="./ADR - 02. Escolha da Stack Frontend (React + Vite + Bootstrap).md">ADR - 02 Escolha da Stack Frontend (React + Vite + Bootstrap)</a> <br/>
<a href="./ADR - 03. Distribuição via Web Responsiva e Mobile Web (PWA).md">ADR - 03 Distribuição via Web Responsiva e Mobile Web (PWA)</a> <br/>
<a href="./ADR - 04. Escolha da API REST Backend (Node.js 24 LTS + Express).md">ADR - 04 Escolha da API REST Backend (Node.js 24 LTS + Express)</a> <br/>
<a href="./ADR - 05. Estratégia de Bancos Relacionais (MySQL em Nuvem e SQLite Local).md">ADR - 05 Estratégia de Bancos Relacionais (MySQL em Nuvem e SQLite Local)</a> <br/>
<a href="./ADR - 06. Armazenamento Offline no Cliente via IndexedDB.md">ADR - 06 Armazenamento Offline no Cliente via IndexedDB</a> <br/>
<a href="./ADR - 07. Garantia de Idempotência e Sincronização via UUIDs.md">ADR - 07 Garantia de Idempotência e Sincronização via UUIDs</a> <br/>
<a href="./ADR - 08. Autenticação e Segurança (bcrypt + JWT + Isolamento por Usuário).md">ADR - 08 Autenticação e Segurança (bcrypt + JWT + Isolamento por Usuário)</a> <br/>
<a href="./ADR - 09. Armazenamento Monetário em Valores Inteiros (Centavos).md">ADR - 09 Armazenamento Monetário em Valores Inteiros (Centavos)</a> <br/>
<a href="./ADR - 10. Hospedagem e Deploy Contínuo no Render (sem Docker).md">ADR - 10 Hospedagem e Deploy Contínuo no Render (sem Docker)</a> <br/>
<a href="./ADR - 11. Estrutura Modular do Repositório e Padronização TypeScrip.md">ADR - 11 Estrutura Modular do Repositório e Padronização TypeScript/Vite</a> <br/>
<a href="./ADR - 12. Remoção de Ferramentas Nativas (Android Studio, SDK e Capacitor).md">ADR - 12 Remoção de Ferramentas Nativas (Android Studio, SDK e Capacitor)</a>.




## Índice das Decisões Arquiteturais

| ID | Título da ADR | Categoria | Status |
| :--- | :--- | :--- | :--- |
| **ADR-001** | Arquitetura Híbrida Online-First com Fallback Offline Local | Arquitetura de Software | Aceito |
| **ADR-002** | Escolha da Stack Frontend (React + Vite + Bootstrap) | Tecnologias Frontend | Aceito |
| **ADR-003** | Distribuição via Web Responsiva e Mobile Web (PWA) | Plataforma / Distribuição | Aceito |
| **ADR-004** | Escolha da API REST Backend (Node.js 24 LTS + Express) | Tecnologias Backend | Aceito |
| **ADR-005** | Estratégia de Bancos Relacionais (MySQL em Nuvem e SQLite Local) | Persistência de Dados | Aceito |
| **ADR-006** | Armazenamento Offline no Cliente via IndexedDB | Cache e Offline | Aceito |
| **ADR-007** | Garantia de Idempotência e Sincronização via UUIDs | Integridade de Dados | Aceito |
| **ADR-008** | Autenticação e Segurança (bcrypt + JWT + Isolamento por Usuário) | Segurança | Aceito |
| **ADR-009** | Armazenamento Monetário em Valores Inteiros (Centavos) | Regra de Negócio / BD | Aceito |
| **ADR-010** | Hospedagem e Deploy Contínuo no Render (sem Docker) | Infraestrutura / DevOps | Aceito |
| **ADR-011** | Estrutura Modular do Repositório e Padronização TypeScript/Vite | Arquitetura de Código | Aceito |
| **ADR-012** | Remoção de Ferramentas Nativas (Android Studio, SDK e Capacitor) | Escopo / Simplificação | Aceito |

---

## Detalhamento dos Registros de Decisão

---




##  Matriz Resumo de Decisões Arquiteturais

| ADR | Assunto | Opção Selecionada | Alternativa Descartada | Razão Principal |
| :--- | :--- | :--- | :--- | :--- |
| **ADR-001** | Estrutura de Conexão | Híbrida Online-First + Fallback Offline | Apenas Online / Apenas Offline | Resiliência e operação contínua |
| **ADR-002** | Stack Frontend | React + Vite + Bootstrap | Angular / Vue / Create React App | Velocidade de build e reatividade |
| **ADR-003** | Distribuição Mobile | Mobile Web PWA | App Nativo Android (Java/Kotlin) | Sem burocracia de lojas e instaladores |
| **ADR-004** | API Backend | Node.js 24 LTS + Express | Python/Django / Java Spring Boot | Mesma linguagem (JS/TS) no projeto |
| **ADR-005** | Banco de Dados | MySQL (Render) + SQLite (Local) | PostgreSQL | Simplicidade local sem perder robustez na nuvem |
| **ADR-006** | Cache Client-Side | IndexedDB | LocalStorage simples | Armazenamento assíncrono NoSQL sem travar UI |
| **ADR-007** | Sincronização | Idempotência via UUIDs v4 | Inserção direta sem chave única | Prevenção de lançamentos duplicados |
| **ADR-008** | Segurança | bcrypt + JWT + `usuario_id` | Senhas em texto puro / Cookies | Proteção de credenciais e isolamento de dados |
| **ADR-009** | Formato Monetário | Inteiro em centavos | Float / Double | Eliminação de erros de arredondamento |
| **ADR-010** | Infraestrutura | Render (Web Service + MySQL) | Docker / Kubernetes / AWS | Deploy simples e gratuito via GitHub |
| **ADR-011** | Estrutura | Pasta `projeto-cdp` (conforme anexo1.png) | Estrutura monolítica legada | Alinhamento com repositório real |
| **ADR-012** | Escopo Mobile | Removido Android Studio/Capacitor | Empacotamento Nativo | Foco 100% na experiência Web/PWA |
