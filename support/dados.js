// Gera os dados de um usuário fictício e único (nunca use dados reais!)
export function gerarUsuario() {
  const numero = `${Date.now()}${Math.floor(Math.random() * 100)}`;

  return {
    nome: 'Aluno',
    sobrenome: 'Academia',
    email: `academia.${numero}@teste.com`,
    senha: 'Senha@123',
    cpf: numero.slice(-11),
    dataNascimento: '2000-01-15',
    telefone: '11987654321',
    cep: '01001000',
    rua: 'Rua da Academia',
    numero: '100',
    complemento: 'Sala 1',
    bairro: 'Centro',
    cidade: 'São Paulo',
    estado: 'São Paulo',
  };
}
