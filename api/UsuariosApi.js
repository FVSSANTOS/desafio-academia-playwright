export class UsuariosApi {
  constructor(request) {
    this.request = request;
  }

  async cadastrar(usuario) {
    return await this.request.post('/api/users', {
      data: {
        firstName: usuario.nome,
        lastName: usuario.sobrenome,
        email: usuario.email,
        password: usuario.senha,
        cpf: usuario.cpf,
        birthDate: usuario.dataNascimento,
        phone: usuario.telefone,
        gender: 'masculino',
        treatment: 'sr',
        zipCode: usuario.cep,
        street: usuario.rua,
        number: usuario.numero,
        complement: usuario.complemento,
        neighborhood: usuario.bairro,
        city: usuario.cidade,
        state: 'SP',
        acceptTerms: true,
      },
    });
  }

  async login(email, senha) {
    return await this.request.post('/api/login', {
      data: { email: email, password: senha },
    });
  }
}
