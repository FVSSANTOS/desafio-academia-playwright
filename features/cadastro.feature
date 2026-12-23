# language: pt
@cadastro
Funcionalidade: Cadastro de usuário
  Como visitante da plataforma
  Quero criar o meu usuário
  Para acessar os módulos de prática

  Contexto:
    Dado que acesso a plataforma
    E abro o formulário de cadastro

  Cenário: Cadastro com sucesso
    Quando preencho o cadastro com dados válidos
    E envio o cadastro
    Então vejo a confirmação do cadastro com o meu nome
    E fecho a confirmação do cadastro
    E vejo a saudação com o meu nome

  Cenário: Cadastro sem aceitar os termos
    Quando preencho o cadastro sem aceitar os termos
    E envio o cadastro
    Então vejo a mensagem "Você precisa aceitar os termos para cadastrar."
