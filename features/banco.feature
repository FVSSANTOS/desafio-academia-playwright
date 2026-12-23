# language: pt
@banco
Funcionalidade: Depósito no banco da plataforma
  Como aluno da academia
  Quero entrar no módulo Banco QA
  Para praticar depósito via API e tela

  Contexto:
    Dado que acesso a plataforma
    Quando faço login com o meu usuário do arquivo .env

    @depositoTela
    Cenário: Depósito pela tela com sucesso
        Quando acesso o módulo Banco QA
        E adiciono no valor do depósito "100"
        E adiciono saldo
        Então vejo a mensagem "Saldo adicionado com sucesso."

