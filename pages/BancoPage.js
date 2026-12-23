export class BancoPage {
    constructor(page) {
        this.page = page;
        this.valorDeposito = page.getByLabel("Valor do depósito");
        this.botaoAcessar = page.locator(".module-card", { hasText: "Banco QA"}).getByRole("button");
        this.botaoAdiconarSaldo = page.getByRole("button", { name: "Adicionar Saldo"});
    }

    async acessarBanco() {
        await this.botaoAcessar.click();
    }

    async preencherValorDeposito(saldo) {
        await this.valorDeposito.fill(saldo);
    }

    async adicionarSaldo() {
        await this.botaoAdiconarSaldo.click();
    }
}