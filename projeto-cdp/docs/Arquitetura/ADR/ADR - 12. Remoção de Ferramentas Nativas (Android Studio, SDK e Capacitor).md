### ADR-012 — Remoção de Ferramentas Nativas (Android Studio, SDK e Capacitor)

* **Status:** Aceito
* **Data:** 05/12/2026
* **Componentes Afetados:** Dependências do projeto, escopo do sistema.

#### 1. Contexto
Em versões iniciais do planejamento (CDP v1.0), cogitou-se utilizar o framework Capacitor para gerar instaladores nativos Android (`.apk` e `.aab`) compilados via Android Studio. A análise de viabilidade demonstrou que isso adicionaria complexidade excessiva de ambiente (JDK, Gradle, Android SDK) sem agregar valor real em relação ao modelo PWA.

#### 2. Decisão
**Remover completamente todas as dependências nativas Android e o framework Capacitor do projeto**:
* Eliminação de arquivos de configuração nativa (`capacitor.config.ts`, pastas `android/`).
* Eliminação da necessidade de instalação do Android Studio e Java SDK na máquina dos desenvolvedores.
* O foco total da experiência mobile passa a ser a **Web Responsiva e o PWA instalável via navegador**.

#### 3. Consequências
* **Positivas:**
  * Redução drástica no tempo de ambiente de desenvolvimento e build do projeto.
  * Fim da necessidade de gerenciar assinaturas digitais de APKs e lojas de aplicativos.
  * Foco total da equipe no aperfeiçoamento das funcionalidades essenciais e da experiência Web/PWA.
* **Trade-offs / Cuidados:**
  * O aplicativo não é listado diretamente na loja Google Play Store (acesso via URL/PWA).

---