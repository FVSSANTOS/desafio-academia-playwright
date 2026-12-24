# Academia de Automação: Playwright + Cucumber

Testes automatizados da plataforma [Testa aí QA](https://projeto-front-automacao.vercel.app/).

## Como rodar

1. Instale as dependências: `npm install`
2. Instale o navegador: `npx playwright install chromium`
3. Copie o `.env.example` para `.env` e coloque o seu usuário do site
4. Rode os testes: `npm test`
5. Veja o relatório: `npm run report`

- Para ver o navegador abrindo: `npm run test:headed`
- Para rodar só uma tag: `npm test -- --grep "@login"`
- Para usar o modo interativo do Playwright: `npm run test:ui`

É preciso ter o Node.js 20.12 ou mais recente.

## O que é testado

| Feature | Tag | O que valida | Precisa do `.env`? |
| --- | --- | --- | --- |
| `acesso.feature` | `@acesso` | Abertura da tela de login | Não |
| `login.feature` | `@login` | Login com sucesso e logins inválidos | Só o login com sucesso |
| `cadastro.feature` | `@cadastro` | Cadastro com sucesso e sem aceitar os termos | Não |
| `api.feature` | `@api` | Cadastro, login e consulta de conta pela API | Não |
| `front-api.feature` | `@front-api` | Usuário criado pela API entrando pela tela | Não |
| `banco.feature` | `@desafio` | Depósito no Banco QA pela tela e pela API | Sim |

O depósito também pode ser rodado separado: `@desafioTela` ou `@desafioAPI`.
Cada execução adiciona saldo de verdade à conta do usuário do `.env`.

## Estrutura do projeto

| Pasta / arquivo | Conteúdo |
| --- | --- |
| `features/` | Cenários em Gherkin, escritos em português |
| `steps/` | Código de cada passo dos cenários |
| `pages/` | Page Objects: elementos e ações de cada tela |
| `api/` | Chamadas à API, separadas por assunto |
| `support/bdd.js` | `Given`, `When`, `Then` e o `ctx` |
| `support/dados.js` | Geração de usuários fictícios |
| `playwright.config.js` | URL da plataforma, tempos de espera e relatório |

## Como criar um teste novo

1. Escreva o cenário em um arquivo `.feature` dentro de `features/`
2. Coloque os elementos da tela em `pages/` ou as chamadas da API em `api/`
3. Implemente os passos em `steps/`, importando `Given`, `When` e `Then` de `support/bdd.js`
4. Rode com `npm test`

Para passar dados de um passo para outro, use o `ctx` (ex.: `ctx.usuario`, `ctx.token`).
Ele começa vazio a cada cenário.

## Quando um teste falha

O relatório (`npm run report`) guarda o screenshot e o trace dos testes que falharam. O trace mostra o passo a passo da execução.
Screenshots só existem nos testes que abrem o navegador.

Nunca envie o `.env` para o Git e não use dados reais nos testes.
