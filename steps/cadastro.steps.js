import { expect } from '@playwright/test';
import { Given, When, Then } from '../support/bdd.js';
import { CadastroPage } from '../pages/CadastroPage.js';
import { gerarUsuario } from '../support/dados.js';

Given('abro o formulário de cadastro', async ({ page }) => {
  const cadastroPage = new CadastroPage(page);
  await cadastroPage.abrir();
});

When('preencho o cadastro com dados válidos', async ({ page, ctx }) => {
  ctx.usuario = gerarUsuario();
  const cadastroPage = new CadastroPage(page);
  await cadastroPage.preencher(ctx.usuario);
  await cadastroPage.aceitarTermos();
});

When('preencho o cadastro sem aceitar os termos', async ({ page, ctx }) => {
  ctx.usuario = gerarUsuario();
  const cadastroPage = new CadastroPage(page);
  await cadastroPage.preencher(ctx.usuario);
});

When('envio o cadastro', async ({ page }) => {
  const cadastroPage = new CadastroPage(page);
  await cadastroPage.enviar();
});

Then('vejo a confirmação do cadastro com o meu nome', async ({ page, ctx }) => {
  const cadastroPage = new CadastroPage(page);
  await expect(cadastroPage.mensagemConfirmacao).toHaveText(
    `Usuário ${ctx.usuario.nome} ${ctx.usuario.sobrenome} criado com sucesso no banco Neon.`,
  );
});

Then('fecho a confirmação do cadastro', async ({ page }) => {
  const cadastroPage = new CadastroPage(page);
  await cadastroPage.fecharConfirmacao();
  await expect(cadastroPage.mensagemConfirmacao).not.toBeVisible();
});
