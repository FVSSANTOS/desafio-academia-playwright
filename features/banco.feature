# language: pt
@desafio
Funcionalidade: Depósito no banco da plataforma
  Como QA
  Quero acessar o módulo Banco QA
  Para praticar depósito via API e tela
   
    @desafioTela
    Cenário: Depósito pela tela com sucesso
        Dado que acesso a plataforma
        Quando faço login com o meu usuário do arquivo .env
        E acesso o módulo Banco QA
        E adiciono no valor do depósito "100"
        E adiciono saldo
        Então vejo a mensagem "Saldo adicionado com sucesso."

    @desafioAPI
    Cenário: Depósito pela API com sucesso
        Dado que faço login pela API com dados do .env
        E a API responde com o status 200
        E a resposta traz um token de acesso
        Quando deposito "100" no BancoQA
        Então a API responde com o status 201
        E a resposta traz a mensagem "Saldo adicionado com sucesso."