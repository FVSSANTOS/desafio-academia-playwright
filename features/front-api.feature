# language: pt
@front-api
Funcionalidade: Massa de teste criada pela API
  Como QA
  Quero criar o usuário pela API e usar pela tela
  Para preparar os dados de forma rápida

  Cenário: Usuário criado pela API entra pela tela
    Dado que cadastrei um novo usuário pela API
    E que acesso a plataforma
    Quando faço login com o usuário criado
    Então vejo a saudação com o meu nome
