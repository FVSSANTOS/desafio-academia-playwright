import { When,Given } from '../support/bdd.js';
import { UsuariosApi } from '../api/UsuariosApi.js';
import { BancoPage } from '../pages/BancoPage.js';
import { BancoQaAPI } from '../api/BancoQaAPI.js';

// Adicionando saldo pela tela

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


// Adicionando saldo pela API

Given('que faço login pela API com dados do .env', async ({ request, ctx }) => {
  const usuariosApi = new UsuariosApi(request);
  ctx.resposta = await usuariosApi.login(process.env.USUARIO_EMAIL, process.env.USUARIO_SENHA);
  ctx.corpo = await ctx.resposta.json();
  ctx.token = ctx.corpo.accessToken;
});

When('deposito {string} no BancoQA', async ({ request, ctx }, valor) => {
  const banco = new BancoQaAPI(request);
  ctx.resposta = await banco.depositar(valor, ctx.token);
  ctx.corpo = await ctx.resposta.json();
});