### ADR-003 — Distribuição via Web Responsiva e Mobile Web (PWA)

* **Status:** Aceito
* **Data:** 03/12/2026
* **Componentes Afetados:** `public/manifest.json`, Service Worker, layout global CSS.

#### 1. Contexto
Desenvolver aplicativos nativos separados para Android e iOS exige manter bases de código distintas, instalar ferramentas pesadas (Android Studio, Xcode, SDKs) e submeter versões a lojas de aplicativos (Google Play e App Store).

#### 2. Decisão
Focar a distribuição do CDP exclusivamente no modelo **Web Responsivo + Mobile Web com suporte a PWA (Progressive Web App)**:
* A mesma aplicação React atende navegadores Desktop, Tablets e Smartphones.
* Configuração do `manifest.json` com nome do app, ícones responsivos, cores do tema e modo de exibição *standalone*.
* Configuração de Service Worker para gerenciamento de cache dos assets estáticos e suporte a prompt de instalação ("Adicionar à Tela Inicial").

#### 3. Consequências
* **Positivas:**
  * Base de código 100% única e compartilhada para todas as plataformas.
  * Acesso imediato pelo navegador sem exigir download de instaladores nas lojas nativas.
  * Atualizações instantâneas para todos os usuários assim que o deploy na nuvem é realizado.
* **Trade-offs / Cuidados:**
  * Recursos avançados de hardware específicos de celular (ex: NFC, Bluetooth) não são utilizados (fora do escopo financeiro).

---