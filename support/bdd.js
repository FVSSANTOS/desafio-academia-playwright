import { test as base, createBdd } from 'playwright-bdd';

// "ctx" é a mochila do cenário: um step guarda dados nela e outro step usa.
// Cada cenário começa com uma mochila nova e vazia.
export const test = base.extend({
  ctx: async ({}, use) => {
    await use({});
  },
});

export const { Given, When, Then } = createBdd(test);
