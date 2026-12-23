import { expect } from '@playwright/test';
import { Then } from '../support/bdd.js';
import { HomePage } from '../pages/HomePage.js';

// Steps que servem para várias features

Then('vejo a mensagem {string}', async ({ page }, mensagem) => {
  await expect(page.getByText(mensagem)).toBeVisible();
});

Then('vejo a saudação com o meu nome', async ({ page, ctx }) => {
  const homePage = new HomePage(page);
  await expect(homePage.saudacao).toHaveText(`Bem-vindo, ${ctx.usuario.nome}!`);
});
