import { expect } from '@playwright/test';
import { When, Then } from '../support/bdd.js';
import { LoginPage } from '../pages/LoginPage.js';
import { HomePage } from '../pages/HomePage.js';

When('faço login com o meu usuário do arquivo .env', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.fazerLogin(process.env.USUARIO_EMAIL, process.env.USUARIO_SENHA);
});

When('faço login com o e-mail {string} e a senha {string}', async ({ page }, email, senha) => {
  const loginPage = new LoginPage(page);
  await loginPage.fazerLogin(email, senha);
});

When('faço login com o usuário criado', async ({ page, ctx }) => {
  const loginPage = new LoginPage(page);
  await loginPage.fazerLogin(ctx.usuario.email, ctx.usuario.senha);
});

Then('vejo a página inicial da plataforma', async ({ page }) => {
  const homePage = new HomePage(page);
  await expect(homePage.titulo).toBeVisible();
});
