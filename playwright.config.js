import { defineConfig } from '@playwright/test';
import { defineBddConfig } from 'playwright-bdd';

// Lê o arquivo .env (se ele existir) e coloca os valores em process.env
try {
  process.loadEnvFile();
} catch {
  // Sem .env: tudo bem, os testes que não precisam de login rodam normalmente
}

// Onde estão as features (Gherkin) e os steps (JavaScript)
const testDir = defineBddConfig({
  features: 'features/**/*.feature',
  steps: ['steps/**/*.js', 'support/**/*.js'],
  language: 'pt',
});

export default defineConfig({
  testDir,
  workers: 2,
  timeout: 60_000,
  expect: { timeout: 10_000 },
  // noCopyPrompt: tira do relatório o botão que copia o erro para colar numa IA
  reporter: [['list'], ['html', { open: 'never', noCopyPrompt: true }]],
  use: {
    baseURL: 'https://projeto-front-automacao.vercel.app',
    actionTimeout: 20_000, // clicar, preencher e chamar a API: espera até 20 s
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
});
