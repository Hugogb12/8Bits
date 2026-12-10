<div align="center">

# 🎮 8Bits

### Sua loja de jogos com alma retrô

</div>

---

## 📑 Sumário

- [Sobre o projeto](#-sobre-o-projeto)
- [Funcionalidades](#-funcionalidades)
- [Tecnologias](#-tecnologias)
- [Pré-requisitos](#-pré-requisitos)
- [Instalação](#-instalação)
- [Servidor de desenvolvimento](#-servidor-de-desenvolvimento)
- [Scripts úteis](#-scripts-úteis)
- [Estrutura do projeto](#-estrutura-do-projeto)
- [Testes](#-testes)
- [Build de produção](#-build-de-produção)
- [Como contribuir](#-como-contribuir)
- [Recursos adicionais](#-recursos-adicionais)
- [Equipe](#-equipe)

---

## 👾 Sobre o projeto

**8Bits** é uma loja virtual de jogos desenvolvida com **Angular**. A ideia é oferecer uma experiência simples, rápida e divertida para quem quer descobrir, explorar e comprar jogos, com uma identidade visual inspirada na era dos 8 bits.

Este projeto foi gerado com o [Angular CLI](https://github.com/angular/angular-cli) versão **22.1.8**.

---

## ✨ Funcionalidades

- 🕹️ **Catálogo de jogos** com imagens, descrições e preços
- 🔎 **Busca e filtros** por nome, categoria e plataforma
- 📄 **Página de detalhes** de cada jogo
- 🛒 **Carrinho de compras** para reunir os jogos escolhidos
- 📱 **Layout responsivo**, para computador, tablet e celular

> 💡 Esta lista pode ser ajustada conforme o que já está implementado no projeto.

---

## 🛠️ Tecnologias

| Tecnologia | Uso |
| --- | --- |
| [Angular](https://angular.dev/) | Framework principal da aplicação |
| [TypeScript](https://www.typescriptlang.org/) | Linguagem do projeto |
| [Angular CLI](https://angular.dev/tools/cli) | Geração de código, build e servidor de desenvolvimento |
| [Vitest](https://vitest.dev/) | Execução dos testes unitários |

---

## 📋 Pré-requisitos

Antes de começar, você vai precisar de:

- [Node.js](https://nodejs.org/) em uma versão LTS compatível com o Angular 22
- [npm](https://www.npmjs.com/) (já vem junto com o Node.js)
- [Git](https://git-scm.com/)
- Angular CLI instalado globalmente:

```bash
npm install -g @angular/cli
```

---

## 📦 Instalação

1. Clone o repositório:

```bash
git clone <url-do-repositorio>
```

2. Entre na pasta do projeto:

```bash
cd 8bits
```

3. Instale as dependências:

```bash
npm install
```

---

## 🚀 Servidor de desenvolvimento

Para iniciar o servidor local, execute:

```bash
ng serve
```

Depois, abra o navegador em `http://localhost:4200/`. A aplicação recarrega automaticamente sempre que você alterar qualquer arquivo do código-fonte.

---

## 🧰 Scripts úteis

| Comando | O que faz |
| --- | --- |
| `ng serve` | Inicia o servidor de desenvolvimento |
| `ng build` | Gera a versão de produção na pasta `dist/` |
| `ng test` | Executa os testes unitários com o Vitest |
| `ng e2e` | Executa os testes de ponta a ponta (e2e) |
| `ng generate component nome` | Cria um novo componente |
| `ng generate --help` | Lista todos os schematics disponíveis |

### Gerando código (scaffolding)

O Angular CLI traz ferramentas poderosas para gerar código. Para criar um novo componente, execute:

```bash
ng generate component nome-do-componente
```

Para ver a lista completa de schematics disponíveis (como `components`, `directives` ou `pipes`), execute:

```bash
ng generate --help
```

---

## 📁 Estrutura do projeto

```text
8bits/
├── public/            # Arquivos estáticos (imagens, ícones, etc.)
├── src/
│   ├── app/           # Componentes, serviços, rotas e demais módulos
│   ├── index.html     # Página principal
│   ├── main.ts        # Ponto de entrada da aplicação
│   └── styles.css     # Estilos globais
├── angular.json       # Configurações do Angular CLI
├── package.json       # Dependências e scripts
└── tsconfig.json      # Configurações do TypeScript
```

> 💡 A estrutura segue o padrão do Angular CLI e pode variar conforme o projeto evolui.

---

## 🧪 Testes

### Testes unitários

Para executar os testes unitários com o [Vitest](https://vitest.dev/), use:

```bash
ng test
```

### Testes end-to-end

Para executar os testes de ponta a ponta (e2e), use:

```bash
ng e2e
```

> ⚠️ O Angular CLI não vem com um framework de testes e2e por padrão. Você pode escolher o que melhor se adapta às suas necessidades.

---

## 🏗️ Build de produção

Para compilar o projeto, execute:

```bash
ng build
```

Os arquivos gerados ficam na pasta `dist/`. Por padrão, o build de produção otimiza a aplicação para ter o melhor desempenho e velocidade.

---

## 🤝 Como contribuir

Contribuições são bem-vindas! Para colaborar:

1. Faça um **fork** do projeto
2. Crie uma branch para a sua alteração:
   ```bash
   git checkout -b feature/minha-feature
   ```
3. Faça o commit das suas mudanças:
   ```bash
   git commit -m "feat: adiciona minha feature"
   ```
4. Envie a branch para o repositório:
   ```bash
   git push origin feature/minha-feature
   ```
5. Abra um **Pull Request**

---

## 📚 Recursos adicionais

- [Visão geral e referência de comandos do Angular CLI](https://angular.dev/tools/cli)
- [Documentação oficial do Angular](https://angular.dev/)
- [Documentação do Vitest](https://vitest.dev/)

---

## 👥 Equipe

Este projeto foi desenvolvido por:

| Nome |
| --- |
| **Hugo Luiz** |
| **Davi Santos** |
| **Ian Lucca** |
| **Thales Grossi** |

<div align="center">
 🕹️

</div>
