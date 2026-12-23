export class CadastroPage {
  constructor(page) {
    this.page = page;
    this.botaoAbaCadastro = page.getByRole('button', { name: 'Cadastro' });
    this.campoNome = page.getByLabel('Nome', { exact: true });
    this.campoSobrenome = page.getByLabel('Sobrenome');
    this.campoCpf = page.getByLabel('CPF');
    this.campoNascimento = page.getByLabel('Data de nascimento');
    this.campoTelefone = page.getByLabel('Telefone');
    this.opcaoMasculino = page.getByLabel('Masculino');
    this.opcaoSenhor = page.getByLabel('Quero ser chamado de Sr.');
    this.campoCep = page.getByLabel('CEP');
    this.campoRua = page.getByLabel('Rua');
    this.campoNumero = page.getByLabel('Número');
    this.campoComplemento = page.getByLabel('Complemento');
    this.campoBairro = page.getByLabel('Bairro');
    this.campoCidade = page.getByLabel('Cidade');
    this.seletorEstado = page.getByLabel('Estado');
    this.caixaTermos = page.getByLabel('Aceito participar dos fluxos de teste da plataforma');
    this.campoEmail = page.getByLabel('E-mail');
    this.campoSenha = page.getByLabel('Senha');
    this.botaoCriar = page.getByRole('button', { name: 'Criar usuário' });
    this.mensagemConfirmacao = page.getByTestId('success-modal-message');
    this.botaoEntendi = page.getByRole('button', { name: 'Entendi' });
  }

  async abrir() {
    await this.botaoAbaCadastro.click();
  }

  async preencher(usuario) {
    await this.campoNome.fill(usuario.nome);
    await this.campoSobrenome.fill(usuario.sobrenome);
    await this.campoCpf.fill(usuario.cpf);
    await this.campoNascimento.fill(usuario.dataNascimento);
    await this.campoTelefone.fill(usuario.telefone);
    await this.opcaoMasculino.check();
    await this.opcaoSenhor.check();
    await this.campoCep.fill(usuario.cep);
    await this.campoRua.fill(usuario.rua);
    await this.campoNumero.fill(usuario.numero);
    await this.campoComplemento.fill(usuario.complemento);
    await this.campoBairro.fill(usuario.bairro);
    await this.campoCidade.fill(usuario.cidade);
    await this.seletorEstado.selectOption(usuario.estado);
    await this.campoEmail.fill(usuario.email);
    await this.campoSenha.fill(usuario.senha);
  }

  async aceitarTermos() {
    await this.caixaTermos.check();
  }

  async enviar() {
    await this.botaoCriar.click();
  }

  async fecharConfirmacao() {
    await this.botaoEntendi.click();
  }
}
