# language: pt
@api
Funcionalidade: API da plataforma Testa aí QA
  Como QA
  Quero testar a API sem abrir o navegador
  Para validar as regras de forma rápida

  Cenário: Cadastrar um usuário pela API
    Quando cadastro um novo usuário pela API
    Então a API responde com o status 201
    E a resposta traz a mensagem "Usuário cadastrado com sucesso. Agora faça login."

  Cenário: Não cadastrar o mesmo e-mail duas vezes
    Dado que cadastrei um novo usuário pela API
    Quando cadastro o mesmo usuário novamente pela API
    Então a API responde com o status 409
    E a resposta traz a mensagem "Já existe um usuário cadastrado com este e-mail."

  Cenário: Login pela API devolve um token
    Dado que cadastrei um novo usuário pela API
    Quando faço login pela API
    Então a API responde com o status 200
    E a resposta traz um token de acesso

  Cenário: Consultar a conta com token
    Dado que cadastrei um novo usuário pela API
    E faço login pela API
    Quando consulto a minha conta pela API
    Então a API responde com o status 200
    E o saldo da conta é 5000

  Cenário: Consultar a conta sem token
    Quando consulto a conta pela API sem token
    Então a API responde com o status 401
    E a resposta traz a mensagem "Token ausente, inválido ou expirado."
