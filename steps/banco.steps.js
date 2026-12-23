import { expect } from '@playwright/test';
import { When, Then } from '../support/bdd.js';
import { BancoPage } from '../pages/BancoPage.js';

When('acesso o módulo Banco QA', async ({ page }) => {
  const banco = new BancoPage(page);
  await banco.acessarBanco();
});

When('adiciono no valor do depósito {string}', async ({ page }, valor) => {
  const banco = new BancoPage(page);
  await banco.preencherValorDeposito(valor);
});

When('adiciono saldo', async ({ page }) => {
  const banco = new BancoPage(page);
  await banco.adicionarSaldo();
});