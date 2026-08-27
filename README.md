# Desafio AEM Edge — Implementação de Componentes e exploração da plataforma

Este repositório contém a implementação de um desafio exploratório do AEM Edge. O objetivo do desafio é a implementação de dois componentes do AEM e um componente extra que utilize Content Fragments. Este trabalho faz parte da Sprint 6 do estágio da WEBJUMP.

O repositório reúne a construção dos componentes e o fluxo necessário para testar os artefatos no ambiente AEM Cloud (Preview / Live).

## Componentes implementados

---

### Social Links

#### 🎯 Objetivo
Criação do novo componente (bloco) **Social Links** para permitir que os autores gerenciem dinamicamente os links de redes sociais, provendo formatação automática de ícones e total compatibilidade com o Universal Editor.

#### 🛠️ O que foi feito
* **Identificação Automática de Rede:** Desenvolvido o bloco `social-links.js` com uma função de parsing que lê a URL inserida (ex: `linkedin.com`) e deduz automaticamente qual é a rede social, renderizando o ícone SVG correspondente (Instagram, Facebook, LinkedIn, X, YouTube, TikTok, WhatsApp, etc).
* **Variantes de Estilo no Universal Editor:** 
  * Configurado o modelo de Contêiner e Item no `_social-links.json`.
  * Adicionada a propriedade `mostrarTexto` no bloco Pai. O autor agora tem um Dropdown no painel de propriedades para alternar visualmente entre **"Não (Apenas Ícones)"** e **"Sim (Ícones e Texto)"**.
* **Layout e Responsividade:** Construção do `social-links.css` utilizando Flexbox (`justify-content: center`) para garantir que os ícones fiquem sempre perfeitamente alinhados ao centro, com transições suaves de hover.
* **UX de Autoria e Instrumentação:**
  * O componente foi inserido nas políticas da Section (`models/_section.json`) para aparecer no menu do Universal Editor.
  * Uso correto do `moveInstrumentation` e preservação dos nós ocultos com `data-aue-prop` para garantir que o AEM não perca o vínculo dos dados na tela.
  * Adição de **Empty States (Estados Vazios)**: Se o componente estiver sem links, uma caixa pontilhada orienta o autor. Se o autor criar um link novo em branco, um "hitbox" circular temporário é renderizado para que ele consiga clicar no canvas e abrir o painel de propriedades.

#### 📸 Evidências

**Capturas de Tela:**
* **Modo Padrão (Apenas Ícones):**
  * <img width="3313" height="1624" alt="image" src="https://github.com/user-attachments/assets/92b95bf0-4af2-47f6-b6d6-b1a3a86ddda9" />

* **Modo Variante (Ícones e Texto):**
  * <img width="3253" height="1529" alt="image" src="https://github.com/user-attachments/assets/6759181e-d468-4c3e-bb20-a1302fb56148" />

* **Visão do Autor (Empty State no Universal Editor):**
  * <img width="2908" height="3120" alt="image" src="https://github.com/user-attachments/assets/590447ec-7daf-4863-8dbd-c1a4368a0792" />
  * <img width="4894" height="1621" alt="image" src="https://github.com/user-attachments/assets/7942efc4-4422-49be-8e99-a3c073f0c80c" />

### Vitrine de produtos(próximo componente)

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

