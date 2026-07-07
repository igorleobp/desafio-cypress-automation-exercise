# Desafio de Automação — Automation Exercise

Projeto de automação de testes do site [automationexercise.com](https://automationexercise.com), cobrindo as camadas **Web (UI)** e **API**, desenvolvido como parte de um desafio técnico de automação.

---

## Stack

### Requisitos do desafio

- **BDD com Cucumber** — cenários escritos em Gherkin (`.feature`) no formato Given/When/Then, integrados ao Cypress via `@badeball/cypress-cucumber-preprocessor`
- **Page Object Model (POM)** — cada página do site tem sua própria classe com locators e actions encapsulados, estendendo uma `BasePage` com elementos compartilhados

### Escolhas técnicas

#### Cypress
O desafio permitia escolher entre Cypress e Playwright. Cypress foi escolhido pela familiaridade com a ferramenta e pelo ecossistema consolidado no mercado.

#### esbuild
Utilizado como bundler para os arquivos de steps do Cucumber, via `@bahmutov/cypress-esbuild-preprocessor`. Foi escolhido por sua velocidade de compilação em comparação com o webpack, reduzindo o tempo entre a edição e a execução dos testes.

---

## Decisões Técnicas

Esta seção documenta as escolhas feitas em pontos onde os requisitos não especificavam uma abordagem, exigindo julgamento técnico.

### Estratégia de seletores

A ordem de preferência adotada foi: `[data-qa]` > `#id` > `.classe` > `cy.contains()`. Atributos `data-qa` são a escolha mais estável porque não dependem de estilo ou estrutura HTML — são colocados explicitamente para fins de teste. Seletores por texto são usados apenas quando nenhum atributo único está disponível.

### Idioma: features em português, código em inglês

Os arquivos `.feature` foram escritos em português para que os cenários sejam compreensíveis por qualquer membro do time, incluindo pessoas não técnicas. O código (Page Objects, steps, configurações) permanece em inglês, seguindo a convenção da indústria e facilitando a leitura de quem trabalha com documentação e bibliotecas em inglês.

### `parseBody()` centralizado nos testes de API

O site automationexercise.com não retorna o header `Content-Type: application/json`, então o Cypress não parseia o body automaticamente — ele chega como string. Em vez de chamar `JSON.parse()` dentro de cada teste, foi criada uma função auxiliar `parseBody()` que normaliza o comportamento: se o body já for objeto, retorna como está; se for string, parseia. Isso mantém os testes limpos e a lógica de adaptação em um único lugar.

### Step `Given` compartilhado entre features

O Cucumber carrega todos os arquivos de step definitions globalmente. Por isso, o step `"O usuário está na página de login e cadastro"` foi definido uma única vez em `register.steps.js` e é reutilizado pelos cenários de login, cadastro e outros que partem da mesma página — sem duplicação e sem arquivo de steps compartilhados separado.

### Email dinâmico no cadastro (W01)

O cenário W01 usa `user_${Date.now()}@test.com` para gerar um email único a cada execução. O site não permite cadastrar o mesmo email duas vezes, então um email fixo quebraria o teste na segunda execução. A abordagem com timestamp garante idempotência sem depender de limpeza manual de dados.

### Contas descartáveis nos testes de API destrutivos (A08 e A09)

Os casos A08 (DELETE) e A09 (PUT) precisam de uma conta existente para operar. Em vez de usar a conta fixa de testes (`john_howard_test@test.com`), cada teste cria uma conta temporária com email dinâmico e opera sobre ela. Isso mantém as camadas UI e API independentes — um teste de API não pode quebrar um teste de UI por ter deletado a conta compartilhada.

### `:invalid` para validação de campo obrigatório (W08)

O formulário de contato usa validação nativa do HTML5, sem mensagens de erro customizadas visíveis no DOM. A pseudo-classe CSS `:invalid` acessa diretamente o estado de validação do navegador, sendo a forma mais precisa de verificar que o campo está inválido sem depender de texto que poderia mudar.

### W03 como Scenario Outline

O caso W03 (login com credenciais inválidas) foi implementado como `Scenario Outline` com uma tabela de `Examples`, cobrindo tanto email inválido quanto senha inválida em combinações distintas. Isso demonstra o recurso de testes orientados a dados do Cucumber e torna cada combinação identificável individualmente nos relatórios.

### Tags `@smoke` e `@regression`

`@smoke` cobre apenas os happy paths críticos (W01, W02, W04, W05, W06) — cenários que, se falharem, indicam que a aplicação está inoperante. `@regression` cobre todos os cenários. A separação permite rodar um feedback rápido em pipelines de CI sem abrir mão da cobertura completa quando necessário.

---

## Pré-requisitos

- [Node.js](https://nodejs.org/) v18 ou superior
- npm v9 ou superior

---

## Instalação

```bash
# Clone o repositório
git clone <url-do-repositorio>
cd desafio-cypress

# Instale as dependências
npm install
```

---

## Executando os Testes

```bash
# Todos os testes (UI + API)
npm test

# Apenas testes de UI (features)
npm run test:web

# Apenas testes de API
npm run test:api

# Apenas cenários críticos (@smoke)
npm run test:smoke

# Interface gráfica (modo interativo)
npx cypress open
```

### Filtrando por caso de teste

```bash
npx cypress run --env tags=@W01   # Cadastro de usuário
npx cypress run --env tags=@W06   # Checkout E2E
npx cypress run --env tags=@regression  # Todos os cenários de regressão
```

---

## Estrutura do Projeto

```
cypress/
├── e2e/
│   ├── features/           ← Cenários BDD (Gherkin)
│   ├── step_definitions/   ← Steps que ligam Gherkin ao código
│   └── api/                ← Testes de API com cy.request()
├── pages/                  ← Page Objects (POM)
├── fixtures/               ← Dados de teste (user.json)
└── support/
    ├── e2e.js
    └── commands.js
```

---

## Cobertura de Testes

### Web (UI)

| ID | Cenário | Tags |
|----|---------|------|
| W01 | Cadastro de novo usuário | `@smoke` `@regression` |
| W02 | Login com credenciais válidas | `@smoke` `@regression`|
| W03 | Login com credenciais inválidas (Scenario Outline) | `@regression` |
| W04 | Busca de produto | `@smoke` `@regression` |
| W05 | Adicionar produto ao carrinho | `@smoke` `@regression` |
| W06 | Fluxo de checkout E2E | `@smoke` `@regression` |
| W07 | Remover produto do carrinho | `@regression` |
| W08 | Validação de campo obrigatório | `@regression` |
| W09 | Navegação por categoria | `@regression` |
| W10 | Scenario Outline + Examples | `@regression` |
| W11 | Tags para organização e filtragem | — |
| W12 | Screenshot automático em falha | — |

### API

| ID | Endpoint | Método |
|----|----------|--------|
| A01 | /api/productsList | GET |
| A02 | /api/brandsList | GET |
| A03 | /api/searchProduct (com parâmetro) | POST |
| A04 | /api/searchProduct (sem parâmetro) | POST |
| A05 | /api/createAccount | POST |
| A06 | /api/verifyLogin (válido) | POST |
| A07 | /api/verifyLogin (inválido) | POST |
| A08 | /api/deleteAccount | DELETE |
| A09 | /api/updateAccount | PUT |
| A10 | Schema validation — /api/productsList | GET |

---

## Conta de Teste

Para os cenários que exigem login (W02, W06), é necessária uma conta previamente cadastrada no site. Configure o email e senha no arquivo `cypress/fixtures/user.json`:

```json
{
  "email": "seu_email@test.com",
  "password": "sua_senha"
}
```
