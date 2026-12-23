# language: pt
@login
Funcionalidade: Login na plataforma Testa aí QA
  Como aluno da academia
  Quero entrar na plataforma com o meu usuário
  Para praticar automação de testes

  Contexto:
    Dado que acesso a plataforma

  Cenário: Login com sucesso
    Quando faço login com o meu usuário do arquivo .env
    Então vejo a página inicial da plataforma

  Esquema do Cenário: Login inválido: <situacao>
    Quando faço login com o e-mail "<email>" e a senha "<senha>"
    Então vejo a mensagem "<mensagem>"

    Exemplos:
      | situacao     | email                    | senha     | mensagem                    |
      | senha errada | academia.aluno@teste.com | Errada123 | Usuário ou senha inválidos. |
      | e-mail vazio |                          | Senha123  | E-mail é obrigatório.       |
      | senha vazia  | academia.aluno@teste.com |           | Senha é obrigatório.        |
