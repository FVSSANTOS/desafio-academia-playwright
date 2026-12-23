# Academia de Automação: Playwright + Cucumber

Testes automatizados da plataforma [Testa aí QA](https://projeto-front-automacao.vercel.app/).

## Como rodar

1. Instale as dependências: `npm install`
2. Instale o navegador: `npx playwright install chromium`
3. Copie o `.env.example` para `.env` e coloque o seu usuário do site
4. Rode os testes: `npm test`
5. Veja o relatório: `npm run report`

Para ver o navegador abrindo: `npm run test:headed`
Para rodar só uma tag: `npm test -- --grep "@login"`
