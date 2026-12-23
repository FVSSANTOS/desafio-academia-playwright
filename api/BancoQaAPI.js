export class BancoQaAPI {
    constructor(request){
        this.request = request;
    }

    async depositar(valor, token) {
        return await this.request.post('/api/banking/deposits', {
            headers: { Authorization: `Bearer ${token}` },
            data: { amount: valor, description: `R$ ${valor} adiconado` },
        });
    }
}