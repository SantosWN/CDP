# CST-12 — Instalação como PWA

## Identificação

- **Código:** CST-12
- **Requisito relacionado:** RF-10 / RNF-08
- **Nome:** Instalação da aplicação como PWA
- **Tipo:** Teste Funcional / Portabilidade
- **Prioridade:** Média

## Objetivo

Verificar se o sistema permite sua instalação como Progressive Web App (PWA) em dispositivos compatíveis.

## Pré-condições

- A aplicação deve estar disponível em ambiente compatível (HTTPS/Vercel ou localhost).
- O navegador deve oferecer suporte à instalação de PWA.
- O arquivo `manifest.json` e o Service Worker devem estar configurados no projeto.

## Procedimento de teste

1. Acessar o sistema pelo navegador web.
2. Verificar se a opção de instalação está disponível na barra de endereço ou no menu do navegador.
3. Selecionar a opção de instalação (ou **"Adicionar à Tela Inicial"**).
4. Confirmar a caixa de diálogo de instalação.
5. Verificar se o aplicativo é aberto em uma janela autônoma (*standalone*) e disponibilizado na tela inicial do dispositivo.

## Resultado esperado

O sistema deve permitir a instalação como PWA em navegadores e dispositivos compatíveis, criando um atalho e permitindo a execução em modo autônomo (*standalone*).

## Resultado obtido

- (x) Aprovado
- ( ) Reprovado

## Evidências

![Login de usuario](./Imagens/WhatsApp%20Image%202026-12-11%20at%2023.12.12.jpeg)
![Login de usuario](./Imagens/WhatsApp%20Image%202026-12-11%20at%2023.12.12%20(1).jpeg)

- Captura de tela da aba **Application > Manifest** e **Service Worker**, no Chrome DevTools, demonstrando que não existem erros de configuração.
- Captura de tela do prompt de instalação exibido no navegador.
- Captura de tela da janela autônoma da aplicação aberta após a instalação (Desktop/Mobile).


