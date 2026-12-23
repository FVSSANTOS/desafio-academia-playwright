# language: pt
@acesso
Funcionalidade: Acesso à plataforma Testa aí QA
  Como aluno da academia
  Quero abrir a plataforma
  Para começar a praticar automação

  Cenário: Abrir a tela de login
    Dado que acesso a plataforma
    Então vejo o título "Testa aí QA - Plataforma de Teste"
    E vejo o botão "Entrar"
