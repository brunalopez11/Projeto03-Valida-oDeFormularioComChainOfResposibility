// PROJETO 03 - VALIDAÇÃO DE FORMULÁRIO COM CHAIN OF RESPONSIBILITY

//Classe base abstrata
class Validador {
  constructor() {
    this.proximo = null;
  }

  setProximo(proximo) {
    this.proximo = proximo;
  }

  validar(dados) {
    throw new Error("O método validar() deve ser implementado nas subclasses.");
  }

  executarProximo(dados) {
    if (this.proximo) {
      this.proximo.validar(dados);
    } else {
      console.log("Todas as validações foram concluídas com sucesso!");
    }
  }
}

//Validador de Email
class ValidadorEmail extends Validador {
  validar(dados) {
    const emailRegex = /^[\\w.-]+@[\\w.-]+\\.\\w{2,}$/;
    if (!emailRegex.test(dados.email)) {
      console.log("E-mail inválido!");
      return;
    }
    console.log("E-mail válido.");
    this.executarProximo(dados);
  }
}

//Validador de Senha
class ValidadorSenha extends Validador {
  validar(dados) {
    const senha = dados.senha;

    const temMinimo = senha.length >= 8;
    const temMaiuscula = /[A-Z]/.test(senha);
    const temNumero = /[0-9]/.test(senha);

    if (!temMinimo || !temMaiuscula || !temNumero) {
      console.log("Senha inválida! (mín. 8 caracteres, uma maiúscula e um número)");
      return;
    }

    console.log("Senha válida.");
    this.executarProximo(dados);
  }
}

//Validador de Username
class ValidadorUsername extends Validador {
  constructor(usuariosExistentes) {
    super();
    this.usuariosExistentes = usuariosExistentes;
  }

  validar(dados) {
    if (this.usuariosExistentes.includes(dados.username)) {
      console.log(`O nome de usuário '${dados.username}' já está em uso.`);
      return;
    }
    console.log("Nome de usuário disponível.");
    this.executarProximo(dados);
  }
}

// Configuração da cadeia de validadores
const validadorEmail = new ValidadorEmail();
const validadorSenha = new ValidadorSenha();
const validadorUsername = new ValidadorUsername(["admin", "joao123", "maria"]);

// Encadeamento: Email → Senha → Username
validadorEmail.setProximo(validadorSenha);
validadorSenha.setProximo(validadorUsername);

// Testes com diferentes entradas

console.log("\n--- TESTE 1: Dados válidos ---");
const formulario1 = {
  email: "usuario@exemplo.com",
  senha: "Senha123",
  username: "novoUsuario"
};
validadorEmail.validar(formulario1);

console.log("\n--- TESTE 2: Email inválido ---");
const formulario2 = {
  email: "usuario@@com",
  senha: "Senha123",
  username: "novoUsuario"
};
validadorEmail.validar(formulario2);

console.log("\n--- TESTE 3: Senha fraca ---");
const formulario3 = {
  email: "teste@dominio.com",
  senha: "abc",
  username: "novoUsuario"
};
validadorEmail.validar(formulario3);

console.log("\n--- TESTE 4: Username já existente ---");
const formulario4 = {
  email: "usuario@dominio.com",
  senha: "Senha123",
  username: "admin"
};
validadorEmail.validar(formulario4);
