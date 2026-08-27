# Desafio AEM Edge — Implementação de Componentes e exploração da plataforma

Este repositório contém a implementação de um desafio exploratório do AEM Edge. O objetivo do desafio é a implementação de dois componentes do AEM e um componente extra que utilize Content Fragments. Este trabalho faz parte da Sprint 6 do estágio da WEBJUMP.

O repositório reúne a construção dos componentes e o fluxo necessário para testar os artefatos no ambiente AEM Cloud (Preview / Live).

## Componentes implementados

---

### Social Links

### Vitrine de produtos

#### 🎯 Objetivo
Criação do bloco **Vitrine de Produtos** para exibir itens em destaque de forma dinâmica, com layout responsivo e configuração simples no Universal Editor.

#### 🛠️ O que foi feito
* Integração com um endpoint configurável para buscar produtos de uma API externa.
* Renderização automática de cards com imagem, título, preço e botão de compra.
* Configuração de título e limite de itens diretamente no modelo do componente.
* Tratamento de estados de carregamento e fallback para manter a experiência consistente em caso de erro.

#### 📸 Evidências

**Capturas de Tela:**
* **Vitrine em carregamento:**
  * Exibição inicial com skeleton cards para manter o layout estável enquanto os dados chegam.
* **Vitrine com produtos:**
  * Cards responsivos com imagem, preço e CTA de compra em destaque.
* **Fallback em caso de erro:**
  * Mensagem de indisponibilidade e botão de tentativa de recarga para manter a experiência amigável ao autor.

### Ficha Café(extra com CF)

## Environments
- Preview: https://main--{repo}--{owner}.aem.page/
- Live: https://main--{repo}--{owner}.aem.live/

## Documentation

Antes de usar este boilerplate AEM, recomendamos ler a documentação em https://www.aem.live, em especial:
1. AEM Authoring: https://www.aem.live/docs/aem-authoring
2. Universal Editor Tutorial: https://www.aem.live/developer/ue-tutorial
3. Component Model Definitions: https://www.aem.live/developer/component-model-definitions
4. Authoring Path Mapping: https://www.aem.live/developer/authoring-path-mapping

## Prerequisites

- nodejs 20 or newer
- AEM Cloud Service release 2026.4 or newer

## Installation

```sh
npm i
```

## Linting

```sh
npm run lint
```

---

